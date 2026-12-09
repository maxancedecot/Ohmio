import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { T, isLang } from "@/content/data";
import { company } from "@/content/company";
import { filled, social } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

// Mentions légales. Les informations que Maxance n'a pas encore fournies restent entre crochets
// et ne s'affichent pas tant qu'elles ne sont pas remplies (aucune donnée inventée).
const TODO = {
  forme: "[FORME JURIDIQUE ET NOM DU TITULAIRE OU DE LA SOCIÉTÉ]",
  acces: "[ACCÈS À LA PROFESSION : compétences professionnelles d'électricien, à fournir]",
  rc: "[ASSURANCE RC PROFESSIONNELLE : assureur et numéro de police, couverture de la sous-traitance]",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = T[lang].legal;
  const c = company();
  const description = `${c.name} · ${lang === "fr" ? "BCE" : "KBO"} ${c.vat.replace(/^BE\s*/i, "")} · ${c.address}`;
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/mentions-legales`,
      languages: { "fr-BE": "/fr/mentions-legales", "nl-BE": "/nl/mentions-legales", "x-default": "/fr/mentions-legales" },
    },
    ...social(lang, `${title} · Ohmio`, description, `/${lang}/mentions-legales`),
  };
}

export default async function MentionsLegales({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = company();
  const bce = c.vat.replace(/^BE\s*/i, "");
  const fr = lang === "fr";
  const rows: [string, string | null][] = [
    [fr ? "Nom commercial" : "Handelsnaam", c.name],
    [fr ? "Forme juridique" : "Rechtsvorm", filled(TODO.forme)],
    [fr ? "Numéro d'entreprise (BCE)" : "Ondernemingsnummer (KBO)", bce],
    [fr ? "Numéro de TVA" : "Btw-nummer", c.vat],
    [fr ? "Siège" : "Zetel", c.address],
    [fr ? "Téléphone" : "Telefoon", c.phone],
    ["E-mail", c.email],
    [fr ? "Accès à la profession" : "Toegang tot het beroep", filled(TODO.acces)],
    [fr ? "Assurance RC professionnelle" : "Beroepsaansprakelijkheidsverzekering", filled(TODO.rc)],
  ];
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760, display: "flex", flexDirection: "column", gap: 24 }}>
        <h1 className="h-l">{T[lang].legal}</h1>
        <dl className="facts" style={{ gridTemplateColumns: "1fr" }}>
          {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p>
          {fr
            ? "Les contrôles de conformité des installations électriques sont réalisés par un organisme agréé indépendant. Ohmio réalise les travaux et coordonne le passage de cet organisme."
            : "De keuring van elektrische installaties wordt uitgevoerd door een onafhankelijk erkend keuringsorganisme. Ohmio voert de werken uit en regelt de keuring."}
        </p>
        <p><Link href={`/${lang}/confidentialite`}>{T[lang].privacy}</Link></p>
      </div>
    </section>
  );
}
