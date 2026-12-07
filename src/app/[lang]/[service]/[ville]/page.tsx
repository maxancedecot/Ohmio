import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LANGS, SERVICES, T, isLang, serviceBySlug, villeBySlug, villesFor } from "@/content/data";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ lang: string; service: string; ville: string }> };

// Une page par combinaison service × ville × langue, générée à la compilation.
export function generateStaticParams() {
  return LANGS.flatMap((lang) =>
    SERVICES.flatMap((s) => villesFor(lang).map((v) => ({ lang, service: s.slug[lang], ville: v.slug })))
  );
}
export const dynamicParams = false;

async function resolve(params: Props["params"]) {
  const p = await params;
  if (!isLang(p.lang)) return null;
  const service = serviceBySlug(p.lang, p.service);
  const ville = villeBySlug(p.lang, p.ville);
  if (!service || !ville) return null;
  return { lang: p.lang, service, ville };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { lang, service, ville } = r;
  const title = `${service.name[lang]} ${T[lang].inCity} ${ville.name}`;
  return {
    title,
    description: `${service.pitch[lang]} ${ville.name}.`,
    alternates: { canonical: `/${lang}/${service.slug[lang]}/${ville.slug}` },
  };
}

export default async function ServiceVillePage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, service, ville } = r;
  const t = T[lang];
  const others = villesFor(lang).filter((v) => v.id !== ville.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name[lang],
    areaServed: { "@type": "City", name: ville.name },
    provider: { "@type": "Electrician", name: "Ohmio" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div className="container">
          <p className="overline">{ville.name}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
            <span className="card__icon"><Image src={`/icons/${service.icon}.svg`} alt="" width={26} height={26} /></span>
          </div>
          <h1>{service.name[lang]} {t.inCity} {ville.name}</h1>
          <p>{service.pitch[lang]}</p>
          <a className="btn btn--accent" href="#devis">{t.cta}</a>
        </div>
      </section>

      {/* TODO contenu unique par page : prix locaux, réglementation (Wallonie/Flandre), délais, exemples de chantiers, FAQ. Voir le brief vitrine. */}

      <section className="section" id="devis">
        <div className="container">
          <h2 style={{ fontSize: 36, lineHeight: "42px" }}>{t.formTitle}</h2>
          <p style={{ color: "var(--ink-muted)", margin: "8px 0 32px" }}>{t.formIntro}</p>
          <QuoteForm lang={lang} serviceId={service.id} villeName={ville.name} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 style={{ fontSize: 22, lineHeight: "28px", marginBottom: 16 }}>{service.name[lang]} · {t.citiesTitle}</h2>
          <ul className="cities">
            {others.map((v) => (
              <li key={v.id}><Link href={`/${lang}/${service.slug[lang]}/${v.slug}`}>{v.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
