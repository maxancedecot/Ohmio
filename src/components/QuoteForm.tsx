"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { SERVICES, T, type Lang } from "@/content/data";

const L = {
  fr: {
    service: "Service", cp: "Code postal", cpHint: "Pour vérifier que nous intervenons chez vous.", bien: "Type de bien",
    biens: ["Maison", "Appartement", "Commerce ou bureau", "Immeuble"], urgence: "Délai souhaité",
    urgences: ["Urgent (panne)", "Dans les 2 semaines", "Projet à planifier"], desc: "Décrivez votre besoin",
    descPh: "Ex. : contrôle négatif reçu pour la vente de notre maison.", nom: "Nom", tel: "Téléphone", email: "E-mail",
    consent: "J'accepte qu'Ohmio utilise ces données pour répondre à ma demande. L'intervention peut être réalisée par un électricien partenaire.",
    marketing: "J'accepte de recevoir des conseils et offres d'Ohmio (désinscription en un clic).",
    send: "Envoyer ma demande", sending: "Envoi…", ok: "Merci, votre demande est bien reçue. Nous vous recontactons rapidement.",
    err: "L'envoi a échoué. Réessayez ou appelez-nous.",
  },
  nl: {
    service: "Dienst", cp: "Postcode", cpHint: "Om na te gaan of wij bij u werken.", bien: "Type woning",
    biens: ["Huis", "Appartement", "Handel of kantoor", "Gebouw"], urgence: "Gewenste termijn",
    urgences: ["Dringend (panne)", "Binnen 2 weken", "Project om te plannen"], desc: "Beschrijf uw vraag",
    descPh: "Bv.: negatieve keuring ontvangen bij de verkoop van ons huis.", nom: "Naam", tel: "Telefoon", email: "E-mail",
    consent: "Ik ga akkoord dat Ohmio deze gegevens gebruikt om mijn aanvraag te beantwoorden. De interventie kan door een partner-elektricien worden uitgevoerd.",
    marketing: "Ik wil tips en aanbiedingen van Ohmio ontvangen (uitschrijven met één klik).",
    send: "Aanvraag versturen", sending: "Versturen…", ok: "Bedankt, uw aanvraag is goed ontvangen. Wij nemen snel contact op.",
    err: "Versturen mislukt. Probeer opnieuw of bel ons.",
  },
};

export function QuoteForm({ lang, serviceId, villeName }: { lang: Lang; serviceId?: string; villeName?: string }) {
  const t = L[lang];
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [tracking, setTracking] = useState<Record<string, string>>({});

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
    const out: Record<string, string> = { page: window.location.pathname, referrer: document.referrer };
    keys.forEach((k) => { const v = p.get(k); if (v) out[k] = v; });
    setTracking(out);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(fd.entries()), lang, ville: villeName ?? null, tracking };
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      setState(res.ok ? "ok" : "err");
    } catch {
      setState("err");
    }
  }

  if (state === "ok") return <p className="notice notice--ok" role="status">{t.ok}</p>;

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="f-service">{t.service}</label>
        <select id="f-service" name="service" defaultValue={serviceId ?? SERVICES[0].id} required>
          {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name[lang]}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-cp">{t.cp}</label>
        <input id="f-cp" name="code_postal" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required aria-describedby="f-cp-hint" />
        <p id="f-cp-hint" className="field__hint">{t.cpHint}</p>
      </div>
      <div className="field">
        <label htmlFor="f-bien">{t.bien}</label>
        <select id="f-bien" name="type_bien" required>{t.biens.map((b) => <option key={b}>{b}</option>)}</select>
      </div>
      <div className="field">
        <label htmlFor="f-urg">{t.urgence}</label>
        <select id="f-urg" name="urgence" required>{t.urgences.map((u) => <option key={u}>{u}</option>)}</select>
      </div>
      <div className="field field--full">
        <label htmlFor="f-desc">{t.desc}</label>
        <textarea id="f-desc" name="description" placeholder={t.descPh} maxLength={2000} />
      </div>
      <div className="field">
        <label htmlFor="f-nom">{t.nom}</label>
        <input id="f-nom" name="nom" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="f-tel">{t.tel}</label>
        <input id="f-tel" name="telephone" type="tel" autoComplete="tel" required maxLength={30} />
      </div>
      <div className="field field--full">
        <label htmlFor="f-email">{t.email}</label>
        <input id="f-email" name="email" type="email" autoComplete="email" maxLength={160} />
      </div>
      <label className="check field--full"><input type="checkbox" name="consent_devis" value="1" required /> {t.consent}</label>
      <label className="check field--full"><input type="checkbox" name="consent_marketing" value="1" /> {t.marketing}</label>
      {siteKey ? (
        <div className="field--full">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={siteKey} />
        </div>
      ) : null}
      {state === "err" ? <p className="notice notice--err field--full" role="alert">{t.err}</p> : null}
      <div className="field--full">
        <button className="btn btn--accent" type="submit" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
      </div>
    </form>
  );
}

export const formTitle = (lang: Lang) => T[lang].formTitle;
