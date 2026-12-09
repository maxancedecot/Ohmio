import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { T, isLang, type Lang } from "@/content/data";
import { company } from "@/content/company";
import { filled, social } from "@/lib/seo";

// BROUILLON de politique de confidentialité, rédigé d'après ce que fait réellement le site (formulaire, /api/leads).
// À faire valider par un juriste avant publication (brief maître : les textes légaux ne sont publiés qu'après validation).
// Les parties entre crochets ne s'affichent pas tant qu'elles ne sont pas remplies.
// Quand Supabase sera activé (enregistrement des demandes), ajouter la base de données aux prestataires (région UE).

type Props = { params: Promise<{ lang: string }> };

const TXT = {
  fr: {
    title: "Politique de confidentialité",
    description: "Quelles données Ohmio collecte via le formulaire de devis, pourquoi, avec qui elles sont partagées et comment exercer vos droits.",
    sections: (c: ReturnType<typeof company>, bce: string) => [
      { h: "Qui est responsable de vos données", p: [`${c.name}, numéro d'entreprise ${bce}, ${c.address}. Contact : ${c.email}.`] },
      { h: "Ce que nous collectons", p: [
        "Quand vous demandez un devis : le service demandé, votre code postal, le type de bien, le délai souhaité, la description de votre besoin, votre nom, votre téléphone et, si vous la donnez, votre adresse e-mail, ainsi que vos choix de consentement.",
        "Avec la demande, nous enregistrons aussi la page d'où elle a été envoyée, le site qui vous y a mené et, s'ils figurent dans l'adresse de la page, les paramètres de campagne publicitaire (utm, gclid, fbclid).",
      ] },
      { h: "Pourquoi", p: [
        "Pour répondre à votre demande, établir un devis et organiser l'intervention : c'est nécessaire avant de conclure un contrat avec vous (article 6.1.b du RGPD).",
        "Pour vous envoyer des conseils et des offres, seulement si vous avez coché la case prévue (article 6.1.a). Vous pouvez retirer cet accord à tout moment, en un clic depuis chaque message.",
        "Pour savoir quelles pages et quelles annonces nous amènent des demandes, à partir des informations de provenance ci-dessus (intérêt légitime, article 6.1.f).",
      ] },
      { h: "Qui reçoit vos données", p: [
        "Si l'intervention est confiée à un électricien partenaire, il reçoit les informations nécessaires pour vous contacter et réaliser le travail. Ohmio reste votre interlocuteur.",
        "Nos prestataires techniques les traitent pour notre compte : Vercel, qui héberge le site, et Resend, qui nous transmet votre demande par e-mail.",
        "[TRANSFERTS HORS DE L'UNION EUROPÉENNE : Vercel et Resend sont des sociétés américaines ; garanties applicables à confirmer avec le juriste]",
        "Si la protection anti-robots du formulaire est activée, Cloudflare (Turnstile) vérifie que la demande vient d'une personne ; votre adresse IP lui est alors transmise.",
        "Nous ne vendons pas vos données.",
      ] },
      { h: "Combien de temps", p: ["[DURÉE DE CONSERVATION DES DEMANDES SANS SUITE, ET DES DOSSIERS CLIENTS : à fixer avec le juriste]"] },
      { h: "Cookies", p: ["Le site n'utilise pas de cookies de mesure d'audience ni de publicité. Si cela change, nous vous demanderons votre accord au préalable."] },
      { h: "Vos droits", p: [
        `Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement ou leur portabilité, et vous opposer au traitement fondé sur notre intérêt légitime. Écrivez-nous à ${c.email}.`,
        "Vous pouvez aussi introduire une plainte auprès de l'Autorité de protection des données (www.autoriteprotectiondonnees.be).",
      ] },
    ],
  },
  nl: {
    title: "Privacyverklaring",
    description: "Welke gegevens Ohmio via het offerteformulier verzamelt, waarom, met wie ze gedeeld worden en hoe u uw rechten uitoefent.",
    sections: (c: ReturnType<typeof company>, bce: string) => [
      { h: "Wie is verantwoordelijk voor uw gegevens", p: [`${c.name}, ondernemingsnummer ${bce}, ${c.address}. Contact: ${c.email}.`] },
      { h: "Wat wij verzamelen", p: [
        "Wanneer u een offerte aanvraagt: de gevraagde dienst, uw postcode, het type woning, de gewenste termijn, de beschrijving van uw vraag, uw naam, uw telefoonnummer en, als u het opgeeft, uw e-mailadres, en uw keuzes over toestemming.",
        "Bij de aanvraag registreren wij ook de pagina waarop ze werd verstuurd, de website die u ernaar leidde en, als ze in het adres van de pagina staan, de parameters van een advertentiecampagne (utm, gclid, fbclid).",
      ] },
      { h: "Waarom", p: [
        "Om uw aanvraag te beantwoorden, een offerte op te maken en de interventie te organiseren: dat is nodig vóór het sluiten van een overeenkomst met u (artikel 6.1.b AVG).",
        "Om u tips en aanbiedingen te sturen, alleen als u het vakje daarvoor hebt aangevinkt (artikel 6.1.a). U kunt die toestemming altijd intrekken, met één klik in elk bericht.",
        "Om te weten welke pagina's en advertenties ons aanvragen opleveren, op basis van de herkomstgegevens hierboven (gerechtvaardigd belang, artikel 6.1.f).",
      ] },
      { h: "Wie uw gegevens ontvangt", p: [
        "Als de interventie aan een partner-elektricien wordt toevertrouwd, ontvangt die de gegevens die nodig zijn om u te contacteren en het werk uit te voeren. Ohmio blijft uw aanspreekpunt.",
        "Onze technische dienstverleners verwerken ze in onze opdracht: Vercel, dat de website host, en Resend, dat uw aanvraag per e-mail aan ons bezorgt.",
        "[DOORGIFTE BUITEN DE EUROPESE UNIE: Vercel en Resend zijn Amerikaanse bedrijven; toepasselijke waarborgen te bevestigen met de jurist]",
        "Als de antirobotbeveiliging van het formulier actief is, controleert Cloudflare (Turnstile) of de aanvraag van een persoon komt; uw IP-adres wordt daarvoor doorgegeven.",
        "Wij verkopen uw gegevens niet.",
      ] },
      { h: "Hoe lang", p: ["[BEWAARTERMIJN VAN AANVRAGEN ZONDER GEVOLG EN VAN KLANTENDOSSIERS: vast te leggen met de jurist]"] },
      { h: "Cookies", p: ["De website gebruikt geen cookies voor bezoekersstatistieken of reclame. Als dat verandert, vragen wij eerst uw toestemming."] },
      { h: "Uw rechten", p: [
        `U kunt inzage, verbetering, wissing, beperking van de verwerking of overdraagbaarheid van uw gegevens vragen, en bezwaar maken tegen de verwerking op basis van ons gerechtvaardigd belang. Schrijf ons op ${c.email}.`,
        "U kunt ook een klacht indienen bij de Gegevensbeschermingsautoriteit (www.gegevensbeschermingsautoriteit.be).",
      ] },
    ],
  },
} satisfies Record<Lang, unknown>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const x = TXT[lang];
  const path = `/${lang}/confidentialite`;
  return {
    title: x.title,
    description: x.description,
    alternates: { canonical: path, languages: { "fr-BE": "/fr/confidentialite", "nl-BE": "/nl/confidentialite", "x-default": "/fr/confidentialite" } },
    ...social(lang, `${x.title} · Ohmio`, x.description, path),
  };
}

export default async function Confidentialite({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = company();
  const bce = c.vat.replace(/^BE\s*/i, "");
  const x = TXT[lang];
  return (
    <section className="section">
      <div className="wrap prose" style={{ maxWidth: 760 }}>
        <h1 className="h-l" style={{ marginBottom: 8 }}>{x.title}</h1>
        {x.sections(c, bce).map((s) => {
          const paras = s.p.map(filled).filter((p): p is string => !!p);
          if (!paras.length) return null;
          return (
            <div key={s.h} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--sapin-900)" }}>{s.h}</h2>
              {paras.map((p) => <p key={p}>{p}</p>)}
            </div>
          );
        })}
        <p style={{ marginTop: 16 }}><Link href={`/${lang}/mentions-legales`}>{T[lang].legal}</Link></p>
      </div>
    </section>
  );
}
