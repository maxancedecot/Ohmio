import type { Lang, Ville } from "@/content/data";
import { BATI_REGION_1981, part1981, type Bati } from "@/content/ville-facts";

// Section « Le bâti à <ville> » des pages ville : chiffres Statbel propres à la commune,
// reliés à deux règles du RGIE/AREI (contrôle à la vente des installations d'avant le 1/10/1981,
// contrôle des parties communes tous les 5 ans). Les chiffres viennent de ville-facts.ts (BATI).

const TYPES = {
  fr: "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des",
  nl: "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van",
};
const STATBEL = {
  fr: "https://statbel.fgov.be/fr/open-data/statistique-cadastrale-du-parc-de-batiments-27",
  nl: "https://statbel.fgov.be/nl/open-data/kadastrale-statistiek-van-het-bestand-van-de-gebouwen-26",
};
const PERIODS = {
  fr: ["Avant 1900", "1900-1918", "1919-1945", "1946-1961", "1962-1970", "1971-1981", "1982-1991", "1992-2001", "2002-2011", "Après 2011"],
  nl: ["Vóór 1900", "1900-1918", "1919-1945", "1946-1961", "1962-1970", "1971-1981", "1982-1991", "1992-2001", "2002-2011", "Na 2011"],
};

export function BuildingStock({ lang, ville, bati }: { lang: Lang; ville: Ville; bati: Bati }) {
  const loc = lang === "fr" ? "fr-BE" : "nl-BE";
  const n = (x: number) => x.toLocaleString(loc);
  const pct = (x: number) => x.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const share = part1981(bati);
  const avg = BATI_REGION_1981[ville.region];
  const appart = Math.round((1000 * bati.logementsAppart) / bati.logements) / 10;
  const max = Math.max(...bati.periodes);
  const fr = lang === "fr";

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap content">
        <div className="content__col">
          <h2 className="h-m">{fr ? `Le bâti à ${ville.name}` : `De gebouwen in ${ville.name}`}</h2>
          <p className="bati__big"><strong>{pct(share)} %</strong>
            {fr ? " des bâtiments de la commune ont été construits en 1981 ou avant." : " van de gebouwen in de gemeente werd gebouwd in 1981 of vroeger."}
          </p>
          <div className="prose">
            <p>
              {fr
                ? `Moyenne wallonne : ${pct(avg)} %. La commune compte ${n(bati.total)} bâtiments et ${n(bati.logements)} logements au 1er janvier 2026 ; ${pct(appart)} % de ces logements se trouvent dans des immeubles à appartements.`
                : `Vlaams gemiddelde: ${pct(avg)} %. De gemeente telt ${n(bati.total)} gebouwen en ${n(bati.logements)} woongelegenheden op 1 januari 2026; ${pct(appart)} % daarvan ligt in een appartementsgebouw.`}
            </p>
            <p>
              {fr
                ? "Dans un bâtiment de cette époque, l'installation électrique d'origine est souvent antérieure au 1er octobre 1981, sauf si elle a été renouvelée depuis. Une installation domestique d'avant cette date doit être contrôlée par un organisme agréé lors de la vente de l'habitation."
                : "In een gebouw uit die periode dateert de oorspronkelijke elektrische installatie vaak van vóór 1 oktober 1981, tenzij ze sindsdien vernieuwd werd. Een huishoudelijke installatie van vóór die datum moet bij de verkoop van de woning gekeurd worden door een erkend organisme."}
            </p>
            <p>
              {fr
                ? "Depuis le 1er juin 2023, les parties communes des immeubles à appartements sont traitées comme des installations non domestiques : elles sont contrôlées tous les 5 ans."
                : "Sinds 1 juni 2023 gelden de gemeenschappelijke delen van appartementsgebouwen als niet-huishoudelijke installaties: ze worden om de 5 jaar gekeurd."}
            </p>
          </div>
          <p className="rules__note">
            {fr ? "Sources : " : "Bronnen: "}
            <a href={STATBEL[lang]} target="_blank" rel="noopener noreferrer">
              {fr ? "Statbel, parc de bâtiments au 1er janvier 2026" : "Statbel, gebouwenpark op 1 januari 2026"}
            </a>
            {fr ? " (tous types de bâtiments) ; " : " (alle types gebouwen); "}
            <a href={TYPES[lang]} target="_blank" rel="noopener noreferrer">
              {fr ? "SPF Économie, types de contrôle" : "FOD Economie, soorten controles"}
            </a>.
          </p>
        </div>
        <div className="content__col">
          <div className="panel">
            <h3 className="bati__title">{fr ? "Bâtiments par période de construction" : "Gebouwen per bouwperiode"}</h3>
            <ul className="bati">
              {bati.periodes.map((c, i) => (
                <li key={i} className={i < 6 ? "bati__old" : undefined}>
                  <span className="bati__label">{PERIODS[lang][i]}</span>
                  <span className="bati__bar" aria-hidden="true"><span style={{ width: `${(100 * c) / max}%` }} /></span>
                  <span className="bati__n">{n(c)}</span>
                </li>
              ))}
            </ul>
            <p className="bati__legend">
              {fr ? "En vert foncé : 1981 ou avant." : "In donkergroen: 1981 of vroeger."}
              {bati.inconnu ? (fr ? ` Période inconnue : ${n(bati.inconnu)} bâtiments.` : ` Bouwperiode onbekend: ${n(bati.inconnu)} gebouwen.`) : null}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
