import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, T, isLang, villesFor, type Lang } from "@/content/data";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: `Ohmio · ${T[lang].tagline}`,
    description: T[lang].heroText,
    alternates: { canonical: `/${lang}`, languages: { "fr-BE": "/fr", "nl-BE": "/nl" } },
  };
}

export default async function Home({ params }: Props) {
  const { lang: l } = await params;
  if (!isLang(l)) notFound();
  const lang: Lang = l;
  const t = T[lang];
  const villes = villesFor(lang);
  const first = villes[0];
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="overline">{t.tagline}</p>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <a className="btn btn--accent" href="#devis">{t.cta}</a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ fontSize: 36, lineHeight: "42px", marginBottom: 32 }}>{t.servicesTitle}</h2>
          <div className="grid">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} lang={lang} cta={t.cta} href={`/${lang}/${s.slug[lang]}/${first.slug}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 style={{ fontSize: 28, lineHeight: "34px", marginBottom: 24 }}>{t.citiesTitle}</h2>
          <ul className="cities">
            {villes.map((v) => (
              <li key={v.id}><Link href={`/${lang}/${SERVICES[0].slug[lang]}/${v.slug}`}>{v.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="devis">
        <div className="container">
          <h2 style={{ fontSize: 36, lineHeight: "42px" }}>{t.formTitle}</h2>
          <p style={{ color: "var(--ink-muted)", margin: "8px 0 32px" }}>{t.formIntro}</p>
          <QuoteForm lang={lang} />
        </div>
      </section>
    </>
  );
}
