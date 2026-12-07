// Source de vérité du contenu des pages service × ville.
// Ajouter une ligne ici crée automatiquement les pages correspondantes (voir generateStaticParams).
// Les champs entre crochets sont à compléter : ne jamais inventer un prix ou un délai.

export type Lang = "fr" | "nl";
export const LANGS: Lang[] = ["fr", "nl"];

export type IconName =
  | "conformite" | "schema-plan" | "tableau-electrique" | "borne-recharge" | "maison"
  | "immeuble" | "depannage" | "mise-a-la-terre" | "panneau-solaire" | "domotique";

export interface Service {
  id: string;
  icon: IconName;
  slug: Record<Lang, string>;
  name: Record<Lang, string>;
  pitch: Record<Lang, string>;
  meta: Record<Lang, string>;
}

export interface Ville {
  id: string;
  lang: Lang;
  slug: string;
  name: string;
  region: "wallonie" | "flandre";
}

export const SERVICES: Service[] = [
  {
    id: "conformite", icon: "conformite",
    slug: { fr: "mise-en-conformite-electrique", nl: "elektrische-keuring-in-orde" },
    name: { fr: "Mise en conformité électrique", nl: "Elektrische installatie in orde brengen" },
    pitch: {
      fr: "Contrôle négatif avant la vente ou après des travaux ? Nous corrigeons votre installation et coordonnons le nouveau contrôle.",
      nl: "Negatieve keuring bij verkoop of na werken? Wij brengen uw installatie in orde en regelen de herkeuring.",
    },
    meta: { fr: "Devis sous [DÉLAI]", nl: "Offerte binnen [TERMIJN]" },
  },
  {
    id: "plans", icon: "schema-plan",
    slug: { fr: "schema-unifilaire-plan-electrique", nl: "eendraadschema-situatieschema" },
    name: { fr: "Schéma unifilaire et plan de position", nl: "Eendraadschema en situatieschema" },
    pitch: {
      fr: "Des plans conformes, prêts pour l'organisme de contrôle.",
      nl: "Conforme schema's, klaar voor het keuringsorganisme.",
    },
    meta: { fr: "À partir de [VOTRE PRIX]", nl: "Vanaf [UW PRIJS]" },
  },
  {
    id: "tableau", icon: "tableau-electrique",
    slug: { fr: "remplacement-tableau-electrique", nl: "zekeringkast-vervangen" },
    name: { fr: "Remplacement de tableau électrique", nl: "Zekeringkast vervangen" },
    pitch: {
      fr: "Un tableau ancien ou à fusibles remplacé par un tableau moderne et sûr.",
      nl: "Een oude zekeringkast vervangen door een moderne, veilige verdeelkast.",
    },
    meta: { fr: "À partir de [VOTRE PRIX]", nl: "Vanaf [UW PRIJS]" },
  },
  {
    id: "borne", icon: "borne-recharge",
    slug: { fr: "installation-borne-de-recharge", nl: "laadpaal-installeren" },
    name: { fr: "Installation de borne de recharge", nl: "Laadpaal installeren" },
    pitch: {
      fr: "Votre borne installée et raccordée, avec vérification du tableau.",
      nl: "Uw laadpaal geplaatst en aangesloten, met controle van de verdeelkast.",
    },
    meta: { fr: "À partir de [VOTRE PRIX]", nl: "Vanaf [UW PRIJS]" },
  },
  {
    id: "renovation", icon: "maison",
    slug: { fr: "renovation-electrique", nl: "elektriciteit-renovatie" },
    name: { fr: "Rénovation électrique complète", nl: "Volledige elektrische renovatie" },
    pitch: {
      fr: "Toute l'installation refaite, du tableau aux prises, avec les plans et le contrôle.",
      nl: "De volledige installatie vernieuwd, van verdeelkast tot stopcontact, met schema's en keuring.",
    },
    meta: { fr: "Visite et devis gratuits", nl: "Gratis bezoek en offerte" },
  },
  {
    id: "neuf", icon: "immeuble",
    slug: { fr: "installation-electrique-construction-neuve", nl: "elektriciteit-nieuwbouw" },
    name: { fr: "Installation en construction neuve", nl: "Elektriciteit in nieuwbouw" },
    pitch: {
      fr: "L'installation complète de votre nouvelle maison, jusqu'au premier contrôle.",
      nl: "De volledige installatie van uw nieuwbouw, tot en met de eerste keuring.",
    },
    meta: { fr: "Visite et devis gratuits", nl: "Gratis bezoek en offerte" },
  },
  {
    id: "depannage", icon: "depannage",
    slug: { fr: "depannage-electrique", nl: "elektricien-depannage" },
    name: { fr: "Dépannage électrique", nl: "Elektrische depannage" },
    pitch: {
      fr: "Panne, différentiel qui saute, prise qui chauffe : nous trouvons la cause et réparons.",
      nl: "Stroompanne, differentieel dat uitvalt, stopcontact dat warm wordt: wij vinden de oorzaak en herstellen.",
    },
    meta: { fr: "Intervention sous [DÉLAI]", nl: "Interventie binnen [TERMIJN]" },
  },
  {
    id: "terre", icon: "mise-a-la-terre",
    slug: { fr: "mise-a-la-terre-differentiel", nl: "aarding-differentieel" },
    name: { fr: "Mise à la terre et différentiels", nl: "Aarding en differentieelschakelaars" },
    pitch: {
      fr: "Une prise de terre mesurée et des différentiels adaptés, comme l'exige le contrôle.",
      nl: "Een gemeten aarding en aangepaste differentieelschakelaars, zoals de keuring vraagt.",
    },
    meta: { fr: "À partir de [VOTRE PRIX]", nl: "Vanaf [UW PRIJS]" },
  },
  {
    id: "solaire", icon: "panneau-solaire",
    slug: { fr: "raccordement-panneaux-solaires-batterie", nl: "zonnepanelen-thuisbatterij-aansluiten" },
    name: { fr: "Panneaux solaires et batterie", nl: "Zonnepanelen en thuisbatterij" },
    pitch: {
      fr: "Raccordement de vos panneaux et de votre batterie au tableau, en toute conformité.",
      nl: "Aansluiting van uw zonnepanelen en thuisbatterij op de verdeelkast, volledig conform.",
    },
    meta: { fr: "Devis sous [DÉLAI]", nl: "Offerte binnen [TERMIJN]" },
  },
  {
    id: "domotique", icon: "domotique",
    slug: { fr: "domotique-eclairage", nl: "domotica-verlichting" },
    name: { fr: "Domotique et éclairage", nl: "Domotica en verlichting" },
    pitch: {
      fr: "Éclairage, volets et chauffage pilotés simplement, depuis un interrupteur ou votre téléphone.",
      nl: "Verlichting, rolluiken en verwarming eenvoudig bediend, met een schakelaar of uw telefoon.",
    },
    meta: { fr: "Visite et devis gratuits", nl: "Gratis bezoek en offerte" },
  },
];

const wal = (slug: string, name: string): Ville => ({ id: slug, lang: "fr", slug, name, region: "wallonie" });
const vla = (slug: string, name: string): Ville => ({ id: slug, lang: "nl", slug, name, region: "flandre" });

export const VILLES: Ville[] = [
  wal("tournai", "Tournai"), wal("mouscron", "Mouscron"), wal("ath", "Ath"), wal("mons", "Mons"),
  wal("leuze-en-hainaut", "Leuze-en-Hainaut"), wal("charleroi", "Charleroi"), wal("enghien", "Enghien"), wal("soignies", "Soignies"),
  vla("kortrijk", "Kortrijk"), vla("waregem", "Waregem"), vla("roeselare", "Roeselare"), vla("oudenaarde", "Oudenaarde"),
  vla("ronse", "Ronse"), vla("ninove", "Ninove"), vla("aalst", "Aalst"), vla("gent", "Gent"),
];

export const T = {
  fr: {
    tagline: "Électricité générale et conformité",
    heroTitle: "Votre électricien en Wallonie picarde et dans le Hainaut",
    heroText: "Mise en conformité, tableaux, bornes de recharge et rénovation. Un devis clair, un travail contrôlé.",
    cta: "Demander un devis",
    servicesTitle: "Nos services",
    citiesTitle: "Où nous intervenons",
    formTitle: "Demander un devis",
    formIntro: "Décrivez votre besoin, nous vous recontactons rapidement.",
    legal: "Mentions légales",
    inCity: "à",
  },
  nl: {
    tagline: "Algemene elektriciteit en keuringen",
    heroTitle: "Uw elektricien in West- en Oost-Vlaanderen",
    heroText: "Installaties in orde brengen, verdeelkasten, laadpalen en renovatie. Een duidelijke offerte, gecontroleerd werk.",
    cta: "Offerte aanvragen",
    servicesTitle: "Onze diensten",
    citiesTitle: "Waar wij werken",
    formTitle: "Offerte aanvragen",
    formIntro: "Beschrijf uw vraag, wij nemen snel contact op.",
    legal: "Wettelijke vermeldingen",
    inCity: "in",
  },
} as const;

export const villesFor = (lang: Lang) => VILLES.filter((v) => v.lang === lang);
export const serviceBySlug = (lang: Lang, slug: string) => SERVICES.find((s) => s.slug[lang] === slug);
export const villeBySlug = (lang: Lang, slug: string) => VILLES.find((v) => v.lang === lang && v.slug === slug);
export const isLang = (x: string): x is Lang => (LANGS as string[]).includes(x);
