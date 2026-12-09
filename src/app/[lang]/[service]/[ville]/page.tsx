import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITY_SEGMENT, SERVICES, T, cityPath, isLang, serviceBySlug, servicePath, serviceVillePath, villeBySlug, villesFor, type Lang } from "@/content/data";
import { RULES_CHECKED_AT, contentFor } from "@/content/service-content";
import { BASE, distanceKm, factsFor } from "@/content/ville-facts";
import { isIndexable, localFor } from "@/content/local";
import { company } from "@/content/company";
import { HeroArt } from "@/components/HeroArt";
import { Crumbs } from "@/components/Crumbs";
import { Rules } from "@/components/Rules";
import { Faq } from "@/components/Faq";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteSection } from "@/components/QuoteSection";
import { CityPage, cityMetadata } from "@/components/CityPage";
import { BUSINESS_ID, SITE_URL, breadcrumbJsonLd, businessJsonLd, filled, jsonLdScript, social } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; service: string; ville: string }> };

// Une page par combinaison service × ville × langue : la page d'arrivée des publicités et des flyers.
// Elle n'est proposée à Google que lorsqu'elle a du contenu local réel (voir src/content/local.ts) ;
// sans cela elle est en « noindex » et la page de référence est la page service (/fr/<service>).
// Sous le segment réservé « electricien » / « elektricien », cette route sert aussi la page ville (CityPage).
// (Un dossier séparé [lang]/electricien/[ville] ne marche pas : pour /nl il n'aurait aucune page,
// et Next.js abandonne alors la pré-génération de toute la route.)
export function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const lang: Lang = params.lang;
  const segments = [...SERVICES.map((s) => s.slug[lang]), CITY_SEGMENT[lang]];
  return segments.flatMap((service) => villesFor(lang).map((v) => ({ service, ville: v.slug })));
}
export const dynamicParams = false;

const isCitySegment = async (params: Props["params"]) => {
  const p = await params;
  return isLang(p.lang) && p.service === CITY_SEGMENT[p.lang] ? p.lang : null;
};

async function resolve(params: Props["params"]) {
  const p = await params;
  if (!isLang(p.lang)) return null;
  const service = serviceBySlug(p.lang, p.service);
  const ville = villeBySlug(p.lang, p.ville);
  const content = service && contentFor(service.id, p.lang);
  const facts = ville && factsFor(ville);
  if (!service || !ville || !content || !facts) return null;
  return { lang: p.lang, service, ville, content, facts };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cityLang = await isCitySegment(params);
  if (cityLang) return cityMetadata(params, cityLang);
  const r = await resolve(params);
  if (!r) return {};
  const { lang, service, ville, content } = r;
  const title = `${service.name[lang]} ${T[lang].inCity} ${ville.name}`;
  const description = `${title}. ${content.problem}`;
  const path = serviceVillePath(lang, service, ville);
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: isIndexable(service.id, ville.id) ? undefined : { index: false, follow: true },
    ...social(lang, `${title} · Ohmio`, description, path),
  };
}

export default async function ServiceVillePage({ params }: Props) {
  const cityLang = await isCitySegment(params);
  if (cityLang) {
    const page = await CityPage({ params, segmentLang: cityLang });
    if (!page) notFound();
    return page;
  }
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, service, ville, content, facts } = r;
  const t = T[lang];
  const phone = company().phoneRaw;
  const local = localFor(service.id, ville.id);
  const others = villesFor(lang).filter((v) => v.id !== ville.id);
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const isBase = facts.sections.some((s) => s.name === "Maulde");
  const km = distanceKm(BASE, facts);

  const title = `${service.name[lang]} ${t.inCity} ${ville.name}`;
  const url = `${SITE_URL}${serviceVillePath(lang, service, ville)}`;
  const meta = filled(local?.delai ?? service.meta[lang]);
  const crumbs = [
    { name: t.home, href: `/${lang}` },
    { name: service.name[lang], href: servicePath(lang, service) },
    { name: ville.name, href: serviceVillePath(lang, service, ville) },
  ];
  const faq = [...(local?.faq ?? []), ...content.faq];
  const sectionNames = facts.sections.map((s) => s.name);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      businessJsonLd(lang),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: title,
        serviceType: service.name[lang],
        description: content.description,
        url,
        areaServed: {
          "@type": "City",
          name: ville.name,
          containedInPlace: { "@type": "AdministrativeArea", name: facts.province },
        },
        provider: { "@id": BUSINESS_ID },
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
              <span className="svc-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/icons/${service.icon}.svg`} alt="" width={32} height={32} />
              </span>
              <p className="eyebrow">{ville.name} · {facts.province}</p>
              <h1 className="h-xl" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>{title}</h1>
              <p className="lead">{content.problem}</p>
              <div className="hero__ctas">
                <a className="btn btn--accent" href="#devis">{t.cta}</a>
                {phone ? <a className="btn btn--ghost-light" href={`tel:${phone.replace(/\s/g, "")}`}>{t.call}</a> : null}
              </div>
              {meta ? <div className="chips"><span className="chip"><span className="chip__dot" aria-hidden="true" />{meta}</span></div> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap content">
          <div className="content__col">
            <div className="prose">
              <h2 className="h-m">{t.serviceInCityTitle} {ville.name}</h2>
              <p>
                {t.serviceInCityText} {ville.name}
                {sectionNames.length > 1 ? ` (${sectionNames.length} ${t.sectionsShort} : ${sectionNames.join(", ")})` : ""}.{" "}
                {isBase ? t.baseHere : `${t.distance} : ${km} ${t.distanceUnit}.`}
              </p>
              {content.local ? <p>{content.local.replace("{grd}", facts.grd)}</p> : null}
              {local?.prix ? <p><strong>{local.prix}</strong></p> : null}
            </div>
            {local?.chantiers?.length ? (
              <ul className="checklist">{local.chantiers.map((c) => <li key={c}>{c}</li>)}</ul>
            ) : null}
            <div className="panel">
              <h2 className="h-m">{t.includedTitle}</h2>
              <ul className="checklist">{content.included.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div>
              <h2 className="h-m" style={{ marginBottom: 16 }}>{t.howTitle}</h2>
              <ol className="howto">{content.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          </div>
          <div className="content__col">
            <Rules title={t.rulesTitle} items={content.rules} checkedLabel={t.rulesChecked} checkedAt={RULES_CHECKED_AT} binding={t.rulesBinding} sourceLabel={t.source} lang={lang} />
            <Faq title={t.faqTitle} items={faq} />
            <p><Link href={servicePath(lang, service)}>{t.moreAbout} : {service.name[lang]}</Link></p>
          </div>
        </div>
      </section>

      <QuoteSection lang={lang} serviceId={service.id} villeName={ville.name} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="h-m">{t.otherServices} {ville.name}</h2></div>
          <div className="rail">
            {related.map((s) => <ServiceCard key={s.id} service={s} lang={lang} href={serviceVillePath(lang, s, ville)} />)}
          </div>
          <p style={{ marginTop: 24 }}><Link href={cityPath(ville)}>{t.electricianIn} {ville.name}</Link></p>
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--sapin-900)", marginBottom: 12 }}>{service.name[lang]} · {t.otherCities}</h3>
            <ul className="pills">
              {others.map((v) => <li key={v.id}><Link href={serviceVillePath(lang, service, v)}>{v.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
