import { notFound } from "next/navigation";
import { T, isLang } from "@/content/data";

export default async function MentionsLegales({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const v = (k: string, ph: string) => process.env[k] || ph;
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 36, lineHeight: "42px", marginBottom: 24 }}>{T[lang].legal}</h1>
        <p>{v("NEXT_PUBLIC_COMPANY_NAME", "Ohmio")}</p>
        <p>BCE : {v("NEXT_PUBLIC_COMPANY_BCE", "[NUMÉRO BCE]")}</p>
        <p>{v("NEXT_PUBLIC_COMPANY_ADDRESS", "[ADRESSE]")}</p>
        <p>{v("NEXT_PUBLIC_COMPANY_PHONE", "[TÉLÉPHONE]")} · {v("NEXT_PUBLIC_COMPANY_EMAIL", "[E-MAIL]")}</p>
        <p>[ACCÈS À LA PROFESSION, ASSURANCE RC PROFESSIONNELLE, POLITIQUE DE CONFIDENTIALITÉ : texte à valider par un juriste]</p>
      </div>
    </section>
  );
}
