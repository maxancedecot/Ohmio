import "server-only";
import { company } from "@/content/company";
import { SERVICES, type Lang } from "@/content/data";

// Notification d'une nouvelle demande de devis à Ohmio, par mail via l'API Resend (brief 03 : les mails passent par Resend).
// Variables d'environnement (Vercel) :
// - RESEND_API_KEY : clé d'API Resend (secrète, jamais dans le code) ;
// - RESEND_FROM : expéditeur, sur un domaine vérifié dans Resend (par défaut « Site Ohmio <site@ohmio.be> »).
// Le destinataire est l'adresse de l'entreprise (src/content/company.ts).

export type LeadData = {
  id: string;
  receivedAt: Date;
  service: string;
  code_postal: string;
  type_bien: string;
  urgence: string;
  description: string;
  nom: string;
  telephone: string;
  email: string | null;
  lang: Lang;
  ville: string | null;
  consent_marketing: boolean;
  tracking: Record<string, string>;
};

export type SendResult = { ok: true; id: string } | { ok: false; error: string };

export const mailConfigured = () => !!process.env.RESEND_API_KEY;

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

const ORIGIN_LABELS: Record<string, string> = {
  page: "Page d'envoi",
  referrer: "Venait de",
  utm_source: "utm_source",
  utm_medium: "utm_medium",
  utm_campaign: "utm_campaign",
  utm_term: "utm_term",
  utm_content: "utm_content",
  gclid: "gclid (Google Ads)",
  fbclid: "fbclid (Meta)",
};

export function leadEmail(d: LeadData) {
  const service = SERVICES.find((s) => s.id === d.service)?.name.fr ?? d.service;
  const urgent = /^(urgent|dringend)/i.test(d.urgence);
  const when = d.receivedAt.toLocaleString("fr-BE", { timeZone: "Europe/Brussels", dateStyle: "full", timeStyle: "short" });
  const tel = d.telephone.replace(/[^\d+]/g, "");

  const subject = oneLine(`${urgent ? "URGENT · " : ""}Demande de devis : ${service} · ${d.code_postal}${d.ville ? ` (${d.ville})` : ""} · ${d.nom}`);

  const client: [string, string, string?][] = [
    ["Nom", d.nom],
    ["Téléphone", d.telephone, `tel:${tel}`],
    ["E-mail", d.email ?? "non donné", d.email ? `mailto:${d.email}` : undefined],
    ["Langue", d.lang === "fr" ? "français" : "néerlandais"],
  ];
  const demande: [string, string][] = [
    ["Service", service],
    ["Code postal", d.code_postal],
    ...(d.ville ? ([["Page ville", d.ville]] as [string, string][]) : []),
    ["Type de bien", d.type_bien],
    ["Délai souhaité", d.urgence],
    ["Accepte les conseils et offres", d.consent_marketing ? "oui" : "non"],
  ];
  const origin: [string, string][] = Object.entries(d.tracking)
    .filter(([k, v]) => v && k in ORIGIN_LABELS)
    .map(([k, v]) => [ORIGIN_LABELS[k], v]);

  const row = (label: string, value: string, href?: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#3F5F58;vertical-align:top;white-space:nowrap">${esc(label)}</td>` +
    `<td style="padding:6px 0;color:#0F2A25;font-weight:600">${href ? `<a href="${esc(href)}" style="color:#13804A">${esc(value)}</a>` : esc(value)}</td></tr>`;
  const table = (rows: [string, string, string?][]) =>
    `<table style="border-collapse:collapse;font-size:15px;line-height:22px">${rows.map(([l, v, h]) => row(l, v, h)).join("")}</table>`;
  const h2 = (t: string) => `<h2 style="margin:24px 0 8px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#3F5F58">${t}</h2>`;

  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;padding:24px;background:#F3F7F5;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:620px;margin:0 auto;background:#FFFFFF;border-radius:18px;padding:28px">
<p style="margin:0 0 4px;font-size:13px;color:#3F5F58">Nouvelle demande de devis · ${esc(when)}</p>
<h1 style="margin:0 0 16px;font-size:22px;line-height:28px;color:#0E3B34">${urgent ? "URGENT · " : ""}${esc(service)} · ${esc(d.code_postal)}</h1>
${h2("Client")}${table(client)}
${h2("Demande")}${table(demande)}
${h2("Description")}<p style="margin:0;font-size:15px;line-height:22px;color:#0F2A25;white-space:pre-wrap">${d.description ? esc(d.description) : "<em>Aucune description.</em>"}</p>
${origin.length ? `${h2("Provenance")}${table(origin)}` : ""}
<p style="margin:24px 0 0;font-size:12px;color:#5E7F78">Référence ${esc(d.id)}${d.email ? " · Répondre à ce mail écrit directement au client." : ""}</p>
</div></body></html>`;

  const lines = (rows: [string, string, string?][]) => rows.map(([l, v]) => `${l} : ${v}`).join("\n");
  const text = [
    `Nouvelle demande de devis · ${when}`,
    "",
    "CLIENT",
    lines(client),
    "",
    "DEMANDE",
    lines(demande),
    "",
    "DESCRIPTION",
    d.description || "Aucune description.",
    ...(origin.length ? ["", "PROVENANCE", lines(origin)] : []),
    "",
    `Référence ${d.id}`,
  ].join("\n");

  return { subject, html, text };
}

// Envoie la notification. Deux essais au plus, avec la même clé d'idempotence : Resend n'envoie pas le mail deux fois.
export async function sendLeadEmail(d: LeadData): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: "RESEND_API_KEY manquante" };
  const { subject, html, text } = leadEmail(d);
  const body = JSON.stringify({
    from: process.env.RESEND_FROM || "Site Ohmio <site@ohmio.be>",
    to: [company().email],
    subject,
    html,
    text,
    ...(d.email ? { reply_to: d.email } : {}),
    tags: [
      { name: "type", value: "demande" },
      { name: "service", value: d.service.replace(/[^A-Za-z0-9_-]/g, "_") },
    ],
  });

  let error = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `demande-${d.id}` },
        body,
        signal: AbortSignal.timeout(8000),
      });
      const json = (await res.json().catch(() => ({}))) as { id?: string; name?: string; message?: string };
      if (res.ok && json.id) return { ok: true, id: json.id };
      error = `${res.status} ${json.name ?? ""} ${json.message ?? ""}`.trim().slice(0, 200);
      if (res.status < 500 && res.status !== 429) break; // erreur de configuration (clé, domaine) : un nouvel essai n'y changerait rien
    } catch (e) {
      error = (e instanceof Error ? e.message : String(e)).slice(0, 200);
    }
  }
  return { ok: false, error };
}
