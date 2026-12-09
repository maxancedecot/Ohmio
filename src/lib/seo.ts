import type { Metadata } from "next";
import { VILLES, type Lang } from "@/content/data";
import { company } from "@/content/company";

// URL publique du site, sans slash final. Sert aux balises absolues (Open Graph, JSON-LD).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

// Un texte qui contient encore un emplacement à compléter ([DÉLAI], [VOTRE PRIX]…) n'est pas affiché :
// il reste dans le code jusqu'à ce que Maxance donne la valeur, mais les visiteurs et Google ne le voient pas.
export const isFilled = (s: string) => !/\[[^\]]+\]/.test(s);
export const filled = (s: string): string | null => (isFilled(s) ? s : null);

const OG_LOCALE: Record<Lang, string> = { fr: "fr_BE", nl: "nl_BE" };

// Balises de partage (Open Graph et X) complètes pour une page. Une page qui définit openGraph remplace celui
// de son parent, image comprise : on repasse donc tout ici, y compris l'image de src/app/[lang]/opengraph-image.tsx.
export function social(lang: Lang, title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const image = { url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: "Ohmio" };
  return {
    openGraph: {
      type: "website",
      siteName: "Ohmio",
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[lang === "fr" ? "nl" : "fr"]],
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// « Rue des Petits Bois 14, 7534 Maulde (Tournai) » → champs séparés pour schema.org.
// Si l'adresse ne suit pas ce format, on garde le texte brut plutôt que de deviner.
function postalAddress(address: string) {
  const m = address.match(/^(.+),\s*(\d{4})\s+([^(]+?)\s*(?:\((.+)\))?$/);
  if (!m) return address;
  return {
    "@type": "PostalAddress",
    streetAddress: m[1].trim(),
    postalCode: m[2],
    addressLocality: m[3].trim(),
    addressCountry: "BE",
  };
}

export const BUSINESS_ID = `${SITE_URL}/#entreprise`;

// Fiche entreprise (schema.org Electrician, sous-type de LocalBusiness), uniquement à partir de company.ts.
// Pas d'horaires, de prix ni d'avis tant qu'ils ne sont pas fournis.
export function businessJsonLd(lang: Lang) {
  const c = company();
  return {
    "@type": "Electrician",
    "@id": BUSINESS_ID,
    name: c.name,
    url: `${SITE_URL}/${lang}`,
    logo: `${SITE_URL}/ohmio-icone-app.svg`,
    image: `${SITE_URL}/${lang}/opengraph-image`,
    telephone: c.phoneRaw.replace(/\s/g, ""),
    email: c.email,
    vatID: c.vat,
    address: postalAddress(c.address),
    areaServed: VILLES.map((v) => ({ "@type": "City", name: v.name })),
    knowsLanguage: ["fr", "nl"],
  };
}

export function jsonLdScript(data: object) {
  // « < » échappé pour qu'aucun texte ne puisse fermer la balise <script>.
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

// Fil d'Ariane schema.org à partir des mêmes éléments que le fil visible.
export function breadcrumbJsonLd(items: { name: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
