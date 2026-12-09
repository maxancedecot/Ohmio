import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, T, VILLES, cityPath, isLang, servicePath, type Lang } from "@/content/data";
import { company } from "@/content/company";
import { ServiceCard } from "@/components/ServiceCard";
import { HeroArt } from "@/components/HeroArt";
import { QuoteSection } from "@/components/QuoteSection";
import { businessJsonLd, isFilled, jsonLdScript, social } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = T[lang].homeTitle;
  const description = T[lang].heroText;
  return {
    title,
    description,
    alternates: { canonical: `/${lang}`, languages: { "fr-BE": "/fr", "nl-BE": "/nl", "x-default": "/fr" } },
    ...social(lang, title, description, `/${lang}`),
  };
}

export default async function Home({ params }: Props) {
  const { lang: l } = await params;
  if (!isLang(l)) notFound();
  const lang: Lang = l;
  const t = T[lang];
  const phone = company().phoneRaw;
  const conformite = SERVICES.find((s) => s.id === "conformite")!;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript({ "@context": "https://schema.org", ...businessJsonLd(lang) })} />
      <section className="hero">
        <div className="wrap">
          <div className="hero__panel">
            <HeroArt />
            <div className="hero__content">
              <p className="eyebrow">{t.tagline}</p>
              <h1 className="h-xl">{t.heroTitle}</h1>
              <p className="lead">{t.heroText}</p>
              <div className="hero__ctas">
                <a className="btn btn--accent" href="#devis">{t.cta}</a>
                {phone ? <a className="btn btn--ghost-light" href={`tel:${phone.replace(/\s/g, "")}`}>{t.call}</a> : null}
              </div>
              <div className="chips">
                {t.chips.filter(isFilled).map((c) => <span key={c} className="chip"><span className="chip__dot" aria-hidden="true" />{c}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l">{t.servicesTitle}</h2>
            <p className="lead">{t.servicesLead}</p>
          </div>
          <div className="rail">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.id} service={s} lang={lang} feature={i === 0} href={servicePath(lang, s)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="etapes" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l">{t.stepsTitle}</h2>
          </div>
          <ol className="steps" style={{ padding: 0, margin: 0, listStyle: "none" }}>
            {t.steps.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step__n">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="immobilier" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="band">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p className="eyebrow" style={{ color: "var(--sapin-200)" }}>{t.realtyEyebrow}</p>
              <h2 className="h-l">{t.realtyTitle}</h2>
              <p className="lead" style={{ color: "#CFE0DA" }}>{t.realtyText}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <ul className="band__list">{t.realtyPoints.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link className="btn btn--accent" href={`${servicePath(lang, conformite)}#devis`}>{t.realtyCta}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="zones" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l">{t.zonesTitle}</h2>
          </div>
          <div className="zones">
            {(["wallonie", "flandre"] as const).map((region) => {
              const villes = VILLES.filter((v) => v.region === region);
              return (
                <div key={region} className="zone">
                  <h3>{region === "wallonie" ? t.wallonie : t.flandre}</h3>
                  <ul className="pills">
                    {villes.map((v) => (
                      <li key={v.id}><Link href={cityPath(v)} hrefLang={v.lang}>{v.name}</Link></li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteSection lang={lang} />
    </>
  );
}
