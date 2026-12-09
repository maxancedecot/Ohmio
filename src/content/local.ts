// Contenu propre à une combinaison service × ville : prix pratiqués sur place, délai, chantiers réalisés, questions locales.
// Une page service × ville n'est proposée à Google (index) que lorsqu'elle a ici du contenu réel.
// Sans cela, elle reste utile aux visiteurs (publicités, flyers) mais en « noindex », pour ne pas publier
// des dizaines de pages qui ne diffèrent que par le nom de la ville (risque de pages satellites).
// Ne jamais inventer : chaque valeur vient de Maxance (prix, délais) ou d'un chantier réellement fait.

export interface LocalContent {
  prix?: string;          // ex. « Entre 450 € et 900 € TVAC pour une maison 3 façades »
  delai?: string;         // ex. « Intervention sous 5 jours ouvrables »
  chantiers?: string[];   // ex. « Kain, maison de 1965 : tableau à fusibles remplacé, PV positif au 2e passage »
  faq?: { q: string; a: string }[];
}

// Clé : `${serviceId}/${villeId}`, par exemple "conformite/tournai".
export const LOCAL: Partial<Record<string, LocalContent>> = {};

export const localFor = (serviceId: string, villeId: string) => LOCAL[`${serviceId}/${villeId}`];

// Indexable seulement avec au moins un chantier réel ou un prix local.
export const isIndexable = (serviceId: string, villeId: string) => {
  const l = localFor(serviceId, villeId);
  return !!l && (!!l.chantiers?.length || !!l.prix);
};
