import type { Ville } from "@/content/data";

// Données vérifiables propres à chaque commune (sources en commentaire), affichées sur les pages ville.
// Rien ici n'est une affirmation commerciale : ce sont des faits publics (province, sections, gestionnaire de réseau…).

export interface Section { name: string; cp: string }
export interface VilleFacts {
  province: string;
  arrondissement: string;
  population: { n: number; year: number };
  sections: Section[];        // anciennes communes fusionnées (sections / deelgemeenten), avec code postal
  lat: number; lon: number;   // centre de la commune
  grd: string;                // gestionnaire du réseau de distribution d'électricité
  facilites?: boolean;        // commune à facilités linguistiques
}

// Sources (consultées le 9 décembre 2026) :
// - Population au 1er janvier 2026, province et arrondissement : Statbel, « Population par commune »
//   https://statbel.fgov.be/fr/themes/population/structure-de-la-population
// - Sections et codes postaux : bpost, liste des codes postaux 2025 https://www.bpost.be/fr/codes-postaux
// - Coordonnées : centre de la commune sur OpenStreetMap (https://www.openstreetmap.org/node/<id>)
// - Facilités linguistiques : art. 8 des lois coordonnées du 18 juillet 1966 sur l'emploi des langues en matière administrative
// - Gestionnaire de réseau, Wallonie : avis CWaPE CD-22e24-CWaPE-0899 (désignation d'ORES Assets à partir du 26/02/2023)
//   et statuts d'ORES Assets au 12/06/2025, annexe 1.
// - Gestionnaire de réseau, Flandre : rapports 2024 de Gaselwest (devenue Fluvius West le 1/1/2025),
//   Intergem (devenue Fluvius Midden-Vlaanderen) et Imewo (devenue Fluvius Imewo), https://over.fluvius.be
// Aucune des 16 communes n'a fusionné au 1er janvier 2025.

// Maulde (7534, section de Tournai), base d'Ohmio : OSM node 662019980.
export const BASE = { lat: 50.6170, lon: 3.5484 };

export const VILLE_FACTS: Record<string, VilleFacts> = {
  "tournai": {
    province: "Hainaut", arrondissement: "Tournai-Mouscron", population: { n: 69066, year: 2026 },
    sections: [{ name: "Tournai", cp: "7500" }, { name: "Ere", cp: "7500" }, { name: "Saint-Maur", cp: "7500" }, { name: "Orcq", cp: "7501" }, { name: "Esplechin", cp: "7502" }, { name: "Froyennes", cp: "7503" }, { name: "Froidmont", cp: "7504" }, { name: "Willemeau", cp: "7506" }, { name: "Ramegnies-Chin", cp: "7520" }, { name: "Templeuve", cp: "7520" }, { name: "Chercq", cp: "7521" }, { name: "Blandain", cp: "7522" }, { name: "Hertain", cp: "7522" }, { name: "Lamain", cp: "7522" }, { name: "Marquain", cp: "7522" }, { name: "Gaurain-Ramecroix", cp: "7530" }, { name: "Havinnes", cp: "7531" }, { name: "Béclers", cp: "7532" }, { name: "Thimougies", cp: "7533" }, { name: "Barry", cp: "7534" }, { name: "Maulde", cp: "7534" }, { name: "Vaulx", cp: "7536" }, { name: "Vezon", cp: "7538" }, { name: "Kain", cp: "7540" }, { name: "Melles", cp: "7540" }, { name: "Quartes", cp: "7540" }, { name: "Rumillies", cp: "7540" }, { name: "Mont-Saint-Aubert", cp: "7542" }, { name: "Mourcourt", cp: "7543" }, { name: "Warchin", cp: "7548" }],
    lat: 50.6056, lon: 3.3878, // OSM node 36162975
    grd: "ORES",
  },
  "mouscron": {
    province: "Hainaut", arrondissement: "Tournai-Mouscron", population: { n: 60410, year: 2026 },
    sections: [{ name: "Mouscron", cp: "7700" }, { name: "Luingne", cp: "7700" }, { name: "Dottignies", cp: "7711" }, { name: "Herseaux", cp: "7712" }],
    lat: 50.7437, lon: 3.2143, // OSM node 539515887
    grd: "ORES", facilites: true,
  },
  "ath": {
    province: "Hainaut", arrondissement: "Ath", population: { n: 30235, year: 2026 },
    sections: [{ name: "Ath", cp: "7800" }, { name: "Lanquesaint", cp: "7800" }, { name: "Irchonwelz", cp: "7801" }, { name: "Ormeignies", cp: "7802" }, { name: "Bouvignies", cp: "7803" }, { name: "Ostiches", cp: "7804" }, { name: "Rebaix", cp: "7804" }, { name: "Maffle", cp: "7810" }, { name: "Arbre", cp: "7811" }, { name: "Houtaing", cp: "7812" }, { name: "Ligne", cp: "7812" }, { name: "Mainvault", cp: "7812" }, { name: "Moulbaix", cp: "7812" }, { name: "Villers-Notre-Dame", cp: "7812" }, { name: "Villers-Saint-Amand", cp: "7812" }, { name: "Ghislenghien", cp: "7822" }, { name: "Isières", cp: "7822" }, { name: "Meslin-l'Évêque", cp: "7822" }, { name: "Gibecq", cp: "7823" }],
    lat: 50.6311, lon: 3.7769, // OSM node 33372516
    grd: "ORES",
  },
  "mons": {
    province: "Hainaut", arrondissement: "Mons", population: { n: 97745, year: 2026 },
    sections: [{ name: "Mons", cp: "7000" }, { name: "Ghlin", cp: "7011" }, { name: "Flénu", cp: "7012" }, { name: "Jemappes", cp: "7012" }, { name: "Maisières", cp: "7020" }, { name: "Nimy", cp: "7020" }, { name: "Havré", cp: "7021" }, { name: "Harmignies", cp: "7022" }, { name: "Harveng", cp: "7022" }, { name: "Hyon", cp: "7022" }, { name: "Mesvin", cp: "7022" }, { name: "Nouvelles", cp: "7022" }, { name: "Ciply", cp: "7024" }, { name: "Saint-Symphorien", cp: "7030" }, { name: "Villers-Saint-Ghislain", cp: "7031" }, { name: "Spiennes", cp: "7032" }, { name: "Cuesmes", cp: "7033" }, { name: "Obourg", cp: "7034" }, { name: "Saint-Denis", cp: "7034" }],
    lat: 50.455, lon: 3.952, // OSM node 893278148
    grd: "ORES",
  },
  "leuze-en-hainaut": {
    province: "Hainaut", arrondissement: "Tournai-Mouscron", population: { n: 14217, year: 2026 },
    sections: [{ name: "Leuze-en-Hainaut", cp: "7900" }, { name: "Grandmetz", cp: "7900" }, { name: "Thieulain", cp: "7901" }, { name: "Blicquy", cp: "7903" }, { name: "Chapelle-à-Oie", cp: "7903" }, { name: "Chapelle-à-Wattines", cp: "7903" }, { name: "Pipaix", cp: "7904" }, { name: "Tourpes", cp: "7904" }, { name: "Willaupuis", cp: "7904" }, { name: "Gallaix", cp: "7906" }],
    lat: 50.6005, lon: 3.6215, // OSM node 34078889
    grd: "ORES",
  },
  "charleroi": {
    province: "Hainaut", arrondissement: "Charleroi", population: { n: 206900, year: 2026 },
    sections: [{ name: "Charleroi", cp: "6000" }, { name: "Marcinelle", cp: "6001" }, { name: "Couillet", cp: "6010" }, { name: "Dampremy", cp: "6020" }, { name: "Goutroux", cp: "6030" }, { name: "Marchienne-au-Pont", cp: "6030" }, { name: "Monceau-sur-Sambre", cp: "6031" }, { name: "Mont-sur-Marchienne", cp: "6032" }, { name: "Jumet", cp: "6040" }, { name: "Gosselies", cp: "6041" }, { name: "Lodelinsart", cp: "6042" }, { name: "Ransart", cp: "6043" }, { name: "Roux", cp: "6044" }, { name: "Gilly", cp: "6060" }, { name: "Montignies-sur-Sambre", cp: "6061" }],
    lat: 50.4116, lon: 4.4445, // OSM node 9002746
    grd: "ORES",
  },
  "enghien": {
    province: "Hainaut", arrondissement: "Ath", population: { n: 14702, year: 2026 },
    sections: [{ name: "Enghien", cp: "7850" }, { name: "Marcq", cp: "7850" }, { name: "Petit-Enghien", cp: "7850" }],
    lat: 50.6957, lon: 4.0412, // OSM node 61756241
    grd: "ORES", facilites: true,
  },
  "soignies": {
    province: "Hainaut", arrondissement: "Soignies", population: { n: 29397, year: 2026 },
    sections: [{ name: "Soignies", cp: "7060" }, { name: "Horrues", cp: "7060" }, { name: "Casteau", cp: "7061" }, { name: "Thieusies", cp: "7061" }, { name: "Naast", cp: "7062" }, { name: "Chaussée-Notre-Dame-Louvignies", cp: "7063" }, { name: "Neufvilles", cp: "7063" }],
    lat: 50.5792, lon: 4.0686, // OSM node 79443904
    grd: "ORES",
  },
  "kortrijk": {
    province: "West-Vlaanderen", arrondissement: "Kortrijk", population: { n: 81523, year: 2026 },
    sections: [{ name: "Kortrijk", cp: "8500" }, { name: "Bissegem", cp: "8501" }, { name: "Heule", cp: "8501" }, { name: "Bellegem", cp: "8510" }, { name: "Kooigem", cp: "8510" }, { name: "Marke", cp: "8510" }, { name: "Rollegem", cp: "8510" }, { name: "Aalbeke", cp: "8511" }],
    lat: 50.8276, lon: 3.266, // OSM node 5458266808
    grd: "Fluvius West",
  },
  "waregem": {
    province: "West-Vlaanderen", arrondissement: "Kortrijk", population: { n: 40737, year: 2026 },
    sections: [{ name: "Waregem", cp: "8790" }, { name: "Beveren-Leie", cp: "8791" }, { name: "Desselgem", cp: "8792" }, { name: "Sint-Eloois-Vijve", cp: "8793" }],
    lat: 50.8868, lon: 3.4324, // OSM node 79454098
    grd: "Fluvius West",
  },
  "roeselare": {
    province: "West-Vlaanderen", arrondissement: "Roeselare", population: { n: 67697, year: 2026 },
    sections: [{ name: "Roeselare", cp: "8800" }, { name: "Beveren", cp: "8800" }, { name: "Oekene", cp: "8800" }, { name: "Rumbeke", cp: "8800" }],
    lat: 50.945, lon: 3.1244, // OSM node 1669149648
    grd: "Fluvius West",
  },
  "oudenaarde": {
    province: "Oost-Vlaanderen", arrondissement: "Oudenaarde", population: { n: 33105, year: 2026 },
    sections: [{ name: "Oudenaarde", cp: "9700" }, { name: "Bevere", cp: "9700" }, { name: "Edelare", cp: "9700" }, { name: "Eine", cp: "9700" }, { name: "Ename", cp: "9700" }, { name: "Heurne", cp: "9700" }, { name: "Leupegem", cp: "9700" }, { name: "Mater", cp: "9700" }, { name: "Melden", cp: "9700" }, { name: "Mullem", cp: "9700" }, { name: "Nederename", cp: "9700" }, { name: "Volkegem", cp: "9700" }, { name: "Welden", cp: "9700" }],
    lat: 50.8434, lon: 3.6041, // OSM node 1639591317
    grd: "Fluvius West",
  },
  "ronse": {
    province: "Oost-Vlaanderen", arrondissement: "Oudenaarde", population: { n: 27731, year: 2026 },
    sections: [{ name: "Ronse", cp: "9600" }],
    lat: 50.7476, lon: 3.6021, // OSM node 1678174119
    grd: "Fluvius West", facilites: true,
  },
  "ninove": {
    province: "Oost-Vlaanderen", arrondissement: "Aalst", population: { n: 40879, year: 2026 },
    sections: [{ name: "Ninove", cp: "9400" }, { name: "Appelterre-Eichem", cp: "9400" }, { name: "Denderwindeke", cp: "9400" }, { name: "Lieferinge", cp: "9400" }, { name: "Nederhasselt", cp: "9400" }, { name: "Okegem", cp: "9400" }, { name: "Voorde", cp: "9400" }, { name: "Pollare", cp: "9401" }, { name: "Meerbeke", cp: "9402" }, { name: "Neigem", cp: "9403" }, { name: "Aspelare", cp: "9404" }, { name: "Outer", cp: "9406" }],
    lat: 50.8354, lon: 4.0242, // OSM node 1630178047
    grd: "Fluvius Midden-Vlaanderen",
  },
  "aalst": {
    province: "Oost-Vlaanderen", arrondissement: "Aalst", population: { n: 93094, year: 2026 },
    sections: [{ name: "Aalst", cp: "9300" }, { name: "Gijzegem", cp: "9308" }, { name: "Hofstade", cp: "9308" }, { name: "Baardegem", cp: "9310" }, { name: "Herdersem", cp: "9310" }, { name: "Meldert", cp: "9310" }, { name: "Moorsel", cp: "9310" }, { name: "Erembodegem", cp: "9320" }, { name: "Nieuwerkerken", cp: "9320" }],
    lat: 50.9383, lon: 4.0392, // OSM node 1668613880
    grd: "Fluvius Midden-Vlaanderen",
  },
  "gent": {
    province: "Oost-Vlaanderen", arrondissement: "Gent", population: { n: 274042, year: 2026 },
    sections: [{ name: "Gent", cp: "9000" }, { name: "Mariakerke", cp: "9030" }, { name: "Drongen", cp: "9031" }, { name: "Wondelgem", cp: "9032" }, { name: "Sint-Amandsberg", cp: "9040" }, { name: "Oostakker", cp: "9041" }, { name: "Desteldonk", cp: "9042" }, { name: "Mendonk", cp: "9042" }, { name: "Sint-Kruis-Winkel", cp: "9042" }, { name: "Gentbrugge", cp: "9050" }, { name: "Ledeberg", cp: "9050" }, { name: "Afsnee", cp: "9051" }, { name: "Sint-Denijs-Westrem", cp: "9051" }, { name: "Zwijnaarde", cp: "9052" }],
    lat: 51.0538, lon: 3.725, // OSM node 1668655163
    grd: "Fluvius Imewo",
  },
};

// Parc de bâtiments au 1er janvier 2026 (Statbel, statistique cadastrale du parc de bâtiments, open data 2026,
// https://statbel.fgov.be/fr/open-data/statistique-cadastrale-du-parc-de-batiments-27). Tous types de bâtiments (R1 à R6).
// periodes = bâtiments achevés : avant 1900, 1900-1918, 1919-1945, 1946-1961, 1962-1970, 1971-1981,
// 1982-1991, 1992-2001, 2002-2011, après 2011 (codes T3.1 à T3.6 et T3.7.1 à T3.7.4) ; inconnu = T3.9.
// logements = T8 ; logementsAppart = T8 des « buildings et immeubles à appartements » (R4).
// Extrait du fichier par script et recoupé avec la version Excel du même jeu de données.
export interface Bati { total: number; periodes: number[]; inconnu: number; logements: number; logementsAppart: number }
export const BATI_DATE = "2026-01-01";
export const BATI_SOURCE = "https://statbel.fgov.be/fr/open-data/statistique-cadastrale-du-parc-de-batiments-27";
// Même calcul pour les régions : part des bâtiments achevés en 1981 ou avant, sur ceux dont la période est connue.
export const BATI_REGION_1981: Record<"wallonie" | "flandre", number> = { wallonie: 76.4, flandre: 64.5 };
export const BATI: Record<string, Bati> = {
  "tournai": { total: 32839, periodes: [7558, 4387, 6098, 3225, 2127, 3381, 1665, 1553, 1367, 1407], inconnu: 71, logements: 37989, logementsAppart: 7781 },
  "mouscron": { total: 28495, periodes: [3546, 2958, 8015, 2944, 2252, 2935, 1215, 1524, 1572, 1459], inconnu: 75, logements: 28158, logementsAppart: 5019 },
  "ath": { total: 14581, periodes: [4944, 1032, 1089, 1146, 918, 1293, 724, 1233, 1064, 1107], inconnu: 31, logements: 15247, logementsAppart: 3235 },
  "mons": { total: 44699, periodes: [13270, 5035, 5178, 5347, 4491, 4338, 1786, 1873, 1434, 1891], inconnu: 56, logements: 53898, logementsAppart: 14875 },
  "leuze-en-hainaut": { total: 7375, periodes: [1557, 1131, 1203, 658, 449, 673, 368, 415, 382, 533], inconnu: 6, logements: 6864, logementsAppart: 1049 },
  "charleroi": { total: 95836, periodes: [35256, 13407, 10491, 12910, 8095, 6805, 2717, 2560, 1756, 1737], inconnu: 102, logements: 103780, logementsAppart: 24054 },
  "enghien": { total: 5661, periodes: [905, 622, 608, 459, 430, 862, 322, 481, 607, 342], inconnu: 23, logements: 6696, logementsAppart: 1833 },
  "soignies": { total: 13184, periodes: [4337, 1302, 830, 976, 965, 1627, 629, 880, 752, 876], inconnu: 10, logements: 13026, logementsAppart: 2287 },
  "kortrijk": { total: 35123, periodes: [3608, 2395, 5714, 5595, 3846, 4214, 2692, 2276, 1652, 3090], inconnu: 41, logements: 40778, logementsAppart: 10522 },
  "waregem": { total: 17485, periodes: [907, 433, 1514, 2726, 1885, 2912, 1800, 1746, 1414, 2123], inconnu: 25, logements: 19376, logementsAppart: 4871 },
  "roeselare": { total: 28962, periodes: [1252, 814, 5264, 3331, 2769, 3160, 2510, 3175, 2888, 3761], inconnu: 38, logements: 32469, logementsAppart: 7816 },
  "oudenaarde": { total: 14627, periodes: [1591, 958, 2230, 1848, 1437, 1609, 1096, 1303, 1175, 1364], inconnu: 16, logements: 16236, logementsAppart: 3957 },
  "ronse": { total: 11824, periodes: [1980, 1452, 3189, 1240, 901, 972, 484, 480, 421, 700], inconnu: 5, logements: 13140, logementsAppart: 3092 },
  "ninove": { total: 17023, periodes: [1200, 1575, 2784, 2194, 1776, 2423, 1404, 1461, 909, 1286], inconnu: 11, logements: 18932, logementsAppart: 4446 },
  "aalst": { total: 36273, periodes: [3496, 2375, 6741, 6581, 4073, 3615, 2457, 2599, 1768, 2543], inconnu: 25, logements: 44301, logementsAppart: 13087 },
  "gent": { total: 96325, periodes: [23685, 10517, 15184, 11459, 7773, 7657, 4571, 5372, 3944, 6101], inconnu: 62, logements: 154816, logementsAppart: 66446 },
};
// Part (en %, une décimale) des bâtiments achevés en 1981 ou avant, sur ceux dont la période est connue.
export const part1981 = (b: Bati) => Math.round((1000 * b.periodes.slice(0, 6).reduce((a, x) => a + x, 0)) / (b.total - b.inconnu)) / 10;

// Distance à vol d'oiseau (formule de haversine), arrondie au kilomètre.
export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export const factsFor = (v: Ville) => VILLE_FACTS[v.id];
