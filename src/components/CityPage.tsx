import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, T, cityPath, isLang, serviceVillePath, villeBySlug, villesFor, type Lang } from "@/content/data";
import { BASE, BATI, distanceKm, factsFor } from "@/content/ville-facts";
import { BuildingStock } from "@/components/BuildingStock";
import { company } from "@/content/company";
import { HeroArt } from "@/components/HeroArt";
import { Crumbs } from "@/components/Crumbs";
import { QuoteSection } from "@/components/QuoteSection";
import { SITE_URL, breadcrumbJsonLd, businessJsonLd, jsonLdScript, social } from "@/lib/seo";

// Page « Électricien à <ville> » (/fr/electricien/<ville>, /nl/elektricien/<ville>), rendue par [lang]/[service]/[ville].
// Son contenu vient de faits publics vérifiés (ville-facts.ts) : sections, province, gestionnaire de réseau, distance.

export type CityProps = { params: Promise<{ lang: string; ville: string }> };

async function resolve(params: CityProps["params"], segmentLang: Lang) {
  const p = await params;
  if (!isLang(p.lang) || p.lang !== segmentLang) return null;
  const ville = villeBySlug(p.lang, p.ville);
  const facts = ville && factsFor(ville);
  if (!ville || !facts) return null;
  return { lang: p.lang, ville, facts };
}

const fmt = (lang: Lang, n: number) => n.toLocaleString(lang === "fr" ? "fr-BE" : "nl-BE");

export async function cityMetadata(params: CityProps["params"], segmentLang: Lang): Promise<Metadata> {
  const r = await resolve(params, segmentLang);
  if (!r) return {};
  const { lang, ville, facts } = r;
  const t = T[lang];
  const title = `${t.electricianIn} ${ville.name}`;
  const n = facts.sections.length;
  const description = lang === "fr"
    ? `Électricien à ${ville.name} (${facts.province}) : conformité, tableau, borne, rénovation et dépannage${n > 1 ? `, dans les ${n} sections` : ""}. Devis en français ou en néerlandais.`
    : `Elektricien in ${ville.name} (${facts.province}): keuring, verdeelkast, laadpaal, renovatie, depannage${n > 1 ? `, in alle ${n} deelgemeenten` : ""}. Offerte in het Nederlands of Frans.`;
  return {
    title,
    description,
    alternates: { canonical: cityPath(ville) },
    ...social(lang, `${title} · Ohmio`, description, cityPath(ville)),
  };
}

export async function CityPage({ params, segmentLang }: { params: CityProps["params"]; segmentLang: Lang }) {
  const r = await resolve(params, segmentLang);
  if (!r) return null;
  const { lang, ville, facts } = r;
  const t = T[lang];
  const phone = company().phoneRaw;
  const isBase = facts.sections.some((s) => s.name === "Maulde");
  const km = distanceKm(BASE, facts);
  const others = villesFor(lang).filter((v) => v.id !== ville.id);
  const regionName = ville.region === "wallonie" ? t.wallonie : t.flandre;
  const crumbs = [{ name: t.home, href: `/${lang}` }, { name: `${t.electricianIn} ${ville.name}`, href: cityPath(ville) }];
  const url = `${SITE_URL}${cityPath(ville)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      businessJsonLd(lang),
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: `${t.electricianIn} ${ville.name}`,
        about: {
          "@type": "City",
          name: ville.name,
          containedInPlace: { "@type": "AdministrativeArea", name: facts.province },
        },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <Crumbs items={crumbs} label={t.breadcrumb} />
      <section className="hero svc-hero">
        <div className="wrap">
          <div className="hero__panel">
            <HeroArt />
            <div className="hero__content">
              <p className="eyebrow">{facts.province} · {regionName}</p>
              <h1 className="h-xl" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>{t.electricianIn} {ville.name}</h1>
              <p className="lead">{t.cityLead} {ville.name}.</p>
              <div className="hero__ctas">
                <a className="btn btn--accent" href="#devis">{t.cta}</a>
                {phone ? <a className="btn btn--ghost-light" href={`tel:${phone.replace(/\s/g, "")}`}>{t.call}</a> : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap content">
          <div className="content__col">
            <div>
              <h2 className="h-m" style={{ marginBottom: 24 }}>{t.cityServicesTitle} {ville.name}</h2>
              <ul className="linklist">
                {SERVICES.map((s) => <li key={s.id}><Link href={serviceVillePath(lang, s, ville)}>{s.name[lang]}</Link></li>)}
              </ul>
            </div>
            {facts.sections.length > 1 ? (
              <div>
                <h2 className="h-m" style={{ marginBottom: 16 }}>{t.sectionsTitle}</h2>
                <ul className="pills pills--plain">
                  {facts.sections.map((s) => <li key={s.name + s.cp}><span>{s.name}<small>{s.cp}</small></span></li>)}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="content__col">
            <div className="panel">
              <h2 className="h-m">{t.cityFactsTitle} {ville.name}</h2>
              <dl className="facts">
                <div><dt>{t.province}</dt><dd>{facts.province}</dd></div>
                <div><dt>{t.arrondissement}</dt><dd>{facts.arrondissement}</dd></div>
                <div><dt>{t.population}</dt><dd>{fmt(lang, facts.population.n)}<small>{facts.population.year}</small></dd></div>
                <div><dt>{t.languages}</dt><dd>{t.languagesValue}{facts.facilites ? <small>{t.facilities}</small> : null}</dd></div>
                <div style={{ gridColumn: "1 / -1" }}><dt>{t.grd}</dt><dd>{facts.grd}<small>{t.grdNote}</small></dd></div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <dt>{t.distance}</dt>
                  <dd>{isBase ? t.baseHere : `${km} ${t.distanceUnit}`}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {BATI[ville.id] ? <BuildingStock lang={lang} ville={ville} bati={BATI[ville.id]} /> : null}

      <QuoteSection lang={lang} villeName={ville.name} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-m" style={{ marginBottom: 16 }}>{t.otherCities}</h2>
          <ul className="pills">
            {others.map((v) => <li key={v.id}><Link href={cityPath(v)}>{v.name}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

