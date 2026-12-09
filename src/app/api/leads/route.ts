import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SERVICES } from "@/content/data";
import { mailConfigured, sendLeadEmail, type SendResult } from "@/lib/lead-mail";

// Demande de devis du site. Deux canaux, chacun actif dès que ses variables d'environnement existent :
// - mail à Ohmio via Resend (RESEND_API_KEY), voir src/lib/lead-mail.ts ;
// - enregistrement dans la table Supabase « demandes » (NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY).
// La demande est acceptée si au moins un canal a réussi. Chaque envoi est journalisé (sans données personnelles)
// dans les journaux Vercel, en attendant le journal du back-office.

const Lead = z.object({
  service: z.string().refine((s) => SERVICES.some((x) => x.id === s), "service inconnu"),
  code_postal: z.string().regex(/^\d{4}$/),
  type_bien: z.string().max(60),
  urgence: z.string().max(60),
  description: z.string().max(2000).optional().default(""),
  nom: z.string().min(1).max(120),
  telephone: z.string().min(6).max(30),
  email: z.email().max(160).optional().or(z.literal("")),
  consent_devis: z.literal("1"),
  consent_marketing: z.string().optional(),
  lang: z.enum(["fr", "nl"]),
  ville: z.string().max(80).nullable().optional(),
  tracking: z.record(z.string(), z.string().max(500)).optional().default({}),
  "cf-turnstile-response": z.string().optional(),
});

async function verifyTurnstile(token: string | undefined, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // désactivé tant que la clé n'est pas configurée
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
  });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = Lead.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const d = parsed.data;

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(d["cf-turnstile-response"], ip))) return NextResponse.json({ error: "captcha" }, { status: 400 });

  const id = crypto.randomUUID();
  const dbConfigured = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!mailConfigured() && !dbConfigured) {
    console.error(JSON.stringify({ event: "demande", id, error: "aucun canal configuré (RESEND_API_KEY ou Supabase)" }));
    return NextResponse.json({ error: "server" }, { status: 500 });
  }

  const [mail, db] = await Promise.all([
    mailConfigured()
      ? sendLeadEmail({
          id,
          receivedAt: new Date(),
          service: d.service,
          code_postal: d.code_postal,
          type_bien: d.type_bien,
          urgence: d.urgence,
          description: d.description,
          nom: d.nom,
          telephone: d.telephone,
          email: d.email || null,
          lang: d.lang,
          ville: d.ville ?? null,
          consent_marketing: d.consent_marketing === "1",
          tracking: d.tracking,
        })
      : null,
    dbConfigured ? insertDemande(d) : null,
  ]);

  const failed = [mail, db].some((r) => r && !r.ok);
  const log = (r: SendResult | null) => (r === null ? "inactif" : r.ok ? { ok: r.id } : { erreur: r.error });
  (failed ? console.error : console.info)(JSON.stringify({ event: "demande", id, service: d.service, mail: log(mail), db: log(db) }));

  if (!mail?.ok && !db?.ok) return NextResponse.json({ error: "server" }, { status: 500 });
  return NextResponse.json({ ok: true });
}

async function insertDemande(d: z.infer<typeof Lead>): Promise<SendResult> {
  const t = d.tracking;
  try {
    const { error } = await supabaseAdmin().from("demandes").insert({
      service_id: d.service,
      code_postal: d.code_postal,
      type_bien: d.type_bien,
      urgence: d.urgence,
      description: d.description,
      nom: d.nom,
      telephone: d.telephone,
      email: d.email || null,
      langue: d.lang,
      ville_page: d.ville ?? null,
      consent_devis: true,
      consent_marketing: d.consent_marketing === "1",
      page: t.page ?? null,
      referrer: t.referrer ?? null,
      utm_source: t.utm_source ?? null,
      utm_medium: t.utm_medium ?? null,
      utm_campaign: t.utm_campaign ?? null,
      utm_term: t.utm_term ?? null,
      utm_content: t.utm_content ?? null,
      gclid: t.gclid ?? null,
      fbclid: t.fbclid ?? null,
    });
    return error ? { ok: false, error: error.message.slice(0, 200) } : { ok: true, id: "inséré" };
  } catch (e) {
    return { ok: false, error: (e instanceof Error ? e.message : String(e)).slice(0, 200) };
  }
}
