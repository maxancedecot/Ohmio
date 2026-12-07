import { notFound } from "next/navigation";
import { T, isLang } from "@/content/data";
import { company } from "@/content/company";

export default async function MentionsLegales({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = company();
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: 12 }}>
        <h1 className="h-l" style={{ marginBottom: 16 }}>{T[lang].legal}</h1>
        <p><strong>{c.name}</strong></p>
        <p>{lang === "fr" ? "Numéro d'entreprise et TVA" : "Ondernemings- en btw-nummer"} : {c.vat}</p>
        <p>{c.address}</p>
        <p>{c.phone} · <a href={`mailto:${c.email}`}>{c.email}</a></p>
        <p>[ACCÈS À LA PROFESSION, ASSURANCE RC PROFESSIONNELLE, POLITIQUE DE CONFIDENTIALITÉ : texte à valider par un juriste]</p>
      </div>
    </section>
  );
}
