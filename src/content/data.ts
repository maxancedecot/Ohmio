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
    homeTitle: "Ohmio · Électricien à Tournai, en Wallonie et en Flandre",
    heroTitle: "Votre installation électrique, en ordre.",
    heroText: "Mise en conformité, tableaux, bornes de recharge et rénovation en Wallonie et en Flandre. Un devis clair, un travail contrôlé.",
    cta: "Demander un devis",
    ctaShort: "Devis",
    call: "Appeler",
    menu: "Ouvrir le menu",
    close: "Fermer le menu",
    navLabel: "Navigation principale",
    navServices: "Services",
    navHow: "Comment ça marche",
    navRealty: "Vente d'un bien",
    navZones: "Zones",
    chips: ["Wallonie et Flandre", "Français · Nederlands", "Devis sous [DÉLAI]"],
    servicesLead: "Du contrôle avant vente à la borne de recharge, un seul interlocuteur pour toute votre installation.",
    stepsTitle: "Simple, du devis au contrôle.",
    steps: [
      { t: "Vous décrivez votre besoin", d: "Deux minutes en ligne, avec une photo si vous voulez. Nous vous rappelons rapidement." },
      { t: "Nous passons et chiffrons", d: "Visite sur place si nécessaire, puis un devis clair et détaillé." },
      { t: "Les travaux, puis le contrôle", d: "Nous réalisons l'installation et coordonnons le passage de l'organisme de contrôle." },
    ],
    realtyEyebrow: "Agents immobiliers, notaires, vendeurs",
    realtyTitle: "Contrôle négatif avant la vente ? On s'en occupe.",
    realtyText: "Un seul interlocuteur pour remettre l'installation en ordre avant l'acte.",
    realtyPoints: ["Lecture du PV et devis rapide", "Travaux planifiés avant l'acte si possible", "Coordination du nouveau contrôle", "Suivi du dossier pour l'agence"],
    realtyCta: "Envoyer un PV",
    zonesTitle: "Où nous intervenons",
    wallonie: "Wallonie",
    flandre: "Flandre",
    servicesTitle: "Nos services",
    citiesTitle: "Où nous intervenons",
    formTitle: "Demander un devis",
    formIntro: "Décrivez votre besoin, nous vous recontactons rapidement.",
    legal: "Mentions légales",
    privacy: "Vie privée",
    inCity: "à",
    home: "Accueil",
    breadcrumb: "Fil d'Ariane",
    includedTitle: "Ce qui est inclus",
    howTitle: "Comment ça se passe",
    rulesTitle: "Ce que dit la réglementation",
    rulesChecked: "Résumé informatif. Sources officielles consultées le",
    rulesBinding: "Seul le texte officiel fait foi.",
    faqTitle: "Questions fréquentes",
    source: "Source",
    electricianIn: "Électricien à",
    cityLead: "Mise en conformité, tableau, borne de recharge, rénovation, dépannage : un seul interlocuteur pour toute votre installation à",
    cityFactsTitle: "Ohmio à",
    sectionsTitle: "Sections desservies",
    cityServicesTitle: "Nos services à",
    province: "Province",
    arrondissement: "Arrondissement",
    population: "Habitants",
    grd: "Gestionnaire du réseau électrique",
    grdNote: "Il pose et remplace le compteur, et raccorde une nouvelle installation, une borne ou des panneaux solaires une fois le contrôle passé.",
    distance: "Distance depuis notre base de Maulde",
    distanceUnit: "km à vol d'oiseau",
    baseHere: "Notre base est à Maulde, une section de Tournai.",
    languages: "Langues",
    languagesValue: "Français et néerlandais",
    facilities: "Commune à facilités linguistiques : nous travaillons en français comme en néerlandais.",
    serviceInCityTitle: "À",
    serviceInCityText: "Nous intervenons dans toute la commune",
    sectionsShort: "sections",
    moreAbout: "Tout savoir sur ce service",
    otherCities: "Ailleurs en Wallonie",
    otherServices: "Autres services à",
    allCities: "Nos zones",
  },
  nl: {
    tagline: "Algemene elektriciteit en keuringen",
    homeTitle: "Ohmio · Elektricien in West- en Oost-Vlaanderen",
    heroTitle: "Uw elektrische installatie, in orde.",
    heroText: "Installaties in orde brengen, verdeelkasten, laadpalen en renovatie in Vlaanderen en Wallonië. Een duidelijke offerte, gecontroleerd werk.",
    cta: "Offerte aanvragen",
    ctaShort: "Offerte",
    call: "Bellen",
    menu: "Menu openen",
    close: "Menu sluiten",
    navLabel: "Hoofdnavigatie",
    navServices: "Diensten",
    navHow: "Hoe het werkt",
    navRealty: "Verkoop van een woning",
    navZones: "Regio's",
    chips: ["Vlaanderen en Wallonië", "Nederlands · Français", "Offerte binnen [TERMIJN]"],
    servicesLead: "Van keuring bij verkoop tot laadpaal: één aanspreekpunt voor uw volledige installatie.",
    stepsTitle: "Eenvoudig, van offerte tot keuring.",
    steps: [
      { t: "U beschrijft uw vraag", d: "Twee minuten online, eventueel met een foto. Wij bellen u snel terug." },
      { t: "Wij komen langs en maken een offerte", d: "Bezoek ter plaatse indien nodig, daarna een duidelijke, gedetailleerde offerte." },
      { t: "De werken, dan de keuring", d: "Wij voeren de installatie uit en regelen de herkeuring." },
    ],
    realtyEyebrow: "Vastgoedmakelaars, notarissen, verkopers",
    realtyTitle: "Negatieve keuring bij verkoop? Wij regelen het.",
    realtyText: "Eén aanspreekpunt om de installatie in orde te brengen vóór de akte.",
    realtyPoints: ["Lezing van het PV en snelle offerte", "Werken gepland vóór de akte indien mogelijk", "Coördinatie van de herkeuring", "Opvolging van het dossier voor het kantoor"],
    realtyCta: "PV doorsturen",
    zonesTitle: "Waar wij werken",
    wallonie: "Wallonië",
    flandre: "Vlaanderen",
    servicesTitle: "Onze diensten",
    citiesTitle: "Waar wij werken",
    formTitle: "Offerte aanvragen",
    formIntro: "Beschrijf uw vraag, wij nemen snel contact op.",
    legal: "Wettelijke vermeldingen",
    privacy: "Privacy",
    inCity: "in",
    home: "Home",
    breadcrumb: "Kruimelpad",
    includedTitle: "Wat is inbegrepen",
    howTitle: "Hoe het verloopt",
    rulesTitle: "Wat de regelgeving zegt",
    rulesChecked: "Informatieve samenvatting. Officiële bronnen geraadpleegd op",
    rulesBinding: "Enkel de officiële tekst is bindend.",
    faqTitle: "Veelgestelde vragen",
    source: "Bron",
    electricianIn: "Elektricien in",
    cityLead: "Keuring in orde brengen, verdeelkast, laadpaal, renovatie, depannage: één aanspreekpunt voor uw volledige installatie in",
    cityFactsTitle: "Ohmio in",
    sectionsTitle: "Deelgemeenten waar wij werken",
    cityServicesTitle: "Onze diensten in",
    province: "Provincie",
    arrondissement: "Arrondissement",
    population: "Inwoners",
    grd: "Distributienetbeheerder",
    grdNote: "Hij plaatst en vervangt de meter en sluit een nieuwe installatie, een laadpaal of zonnepanelen aan zodra de keuring in orde is.",
    distance: "Afstand tot onze basis in Maulde",
    distanceUnit: "km in vogelvlucht",
    baseHere: "Onze basis ligt in Maulde, een deelgemeente van Doornik.",
    languages: "Talen",
    languagesValue: "Nederlands en Frans",
    facilities: "Faciliteitengemeente: wij werken zowel in het Nederlands als in het Frans.",
    serviceInCityTitle: "In",
    serviceInCityText: "Wij werken in de hele gemeente",
    sectionsShort: "deelgemeenten",
    moreAbout: "Alles over deze dienst",
    otherCities: "Elders in Vlaanderen",
    otherServices: "Andere diensten in",
    allCities: "Onze regio's",
  },
} as const;

// Segment d'URL des pages ville : /fr/electricien/tournai, /nl/elektricien/kortrijk.
export const CITY_SEGMENT: Record<Lang, string> = { fr: "electricien", nl: "elektricien" };
export const cityPath = (v: Ville) => `/${v.lang}/${CITY_SEGMENT[v.lang]}/${v.slug}`;
export const servicePath = (lang: Lang, s: Service) => `/${lang}/${s.slug[lang]}`;
export const serviceVillePath = (lang: Lang, s: Service, v: Ville) => `/${lang}/${s.slug[lang]}/${v.slug}`;

export const villesFor = (lang: Lang) => VILLES.filter((v) => v.lang === lang);
export const serviceBySlug = (lang: Lang, slug: string) => SERVICES.find((s) => s.slug[lang] === slug);
export const villeBySlug = (lang: Lang, slug: string) => VILLES.find((v) => v.lang === lang && v.slug === slug);
export const isLang = (x: string): x is Lang => (LANGS as string[]).includes(x);
