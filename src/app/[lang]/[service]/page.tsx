import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, T, isLang, serviceBySlug, servicePath, serviceVillePath, villesFor, type Lang } from "@/content/data";
import { RULES_CHECKED_AT, contentFor } from "@/content/service-content";
import { company } from "@/content/company";
import { HeroArt } from "@/components/HeroArt";
import { Crumbs } from "@/components/Crumbs";
import { Rules } from "@/components/Rules";
import { Faq } from "@/components/Faq";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteSection } from "@/components/QuoteSection";
import { BUSINESS_ID, SITE_URL, breadcrumbJsonLd, businessJsonLd, faqJsonLd, filled, jsonLdScript, social } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; service: string }> };

// Une page par service et par langue : la page de référence du service (FR pour la Wallonie, NL pour la Flandre).
export function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const lang: Lang = params.lang;
  return SERVICES.map((s) => ({ service: s.slug[lang] }));
}
export const dynamicParams = false;

async function resolve(params: Props["params"]) {
  const p = await params;
  if (!isLang(p.lang)) return null;
  const service = serviceBySlug(p.lang, p.service);
  const content = service && contentFor(service.id, p.lang);
  if (!service || !content) return null;
  return { lang: p.lang, service, content };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { lang, service, content } = r;
  const region = lang === "fr" ? T.fr.wallonie : T.nl.flandre;
  const title = `${service.name[lang]} ${lang === "fr" ? "en" : "in"} ${region}`;
  const fr = SERVICES.find((s) => s.id === service.id)!;
  return {
    title,
    description: content.description,
    alternates: {
      canonical: servicePath(lang, service),
      languages: { "fr-BE": servicePath("fr", fr), "nl-BE": servicePath("nl", fr), "x-default": servicePath("fr", fr) },
    },
    ...social(lang, `${title} · Ohmio`, content.description, servicePath(lang, service)),
  };
}

export default async function ServicePage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, service, content } = r;
  const t = T[lang];
  const phone = company().phoneRaw;
  const villes = villesFor(lang);
  const related = SERVICES.filter((s) => s.id !== service.id);
  const meta = filled(service.meta[lang]);
  const region = lang === "fr" ? t.wallonie : t.flandre;
  const url = `${SITE_URL}${servicePath(lang, service)}`;
  const crumbs = [{ name: t.home, href: `/${lang}` }, { name: service.name[lang], href: servicePath(lang, service) }];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      businessJsonLd(lang),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name[lang],
        serviceType: service.name[lang],
        description: content.description,
        url,
        areaServed: villes.map((v) => ({ "@type": "City", name: v.name })),
        provider: { "@id": BUSINESS_ID },
      },
      breadcrumbJsonLd(crumbs),
      ...(content.faq.length ? [faqJsonLd(content.faq)] : []),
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
              <p className="eyebrow">{region}</p>
              <h1 className="h-xl" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>{service.name[lang]}</h1>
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
            <div className="prose">{content.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <div>
              <h2 className="h-m" style={{ marginBottom: 16 }}>{t.howTitle}</h2>
              <ol className="howto">{content.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <Rules title={t.rulesTitle} items={content.rules} checkedLabel={t.rulesChecked} checkedAt={RULES_CHECKED_AT} binding={t.rulesBinding} sourceLabel={t.source} lang={lang} />
          </div>
          <div className="content__col">
            <div className="panel">
              <h2 className="h-m">{t.includedTitle}</h2>
              <ul className="checklist">{content.included.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <Faq title={t.faqTitle} items={content.faq} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-m" style={{ marginBottom: 24 }}>{service.name[lang]} · {t.zonesTitle}</h2>
          <ul className="linklist">
            {villes.map((v) => <li key={v.id}><Link href={serviceVillePath(lang, service, v)}>{service.name[lang]} {t.inCity} {v.name}</Link></li>)}
          </ul>
        </div>
      </section>

      <QuoteSection lang={lang} serviceId={service.id} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="h-m">{t.servicesTitle}</h2></div>
          <div className="rail">
            {related.map((s) => <ServiceCard key={s.id} service={s} lang={lang} href={servicePath(lang, s)} />)}
          </div>
        </div>
      </section>
    </>
  );
}
