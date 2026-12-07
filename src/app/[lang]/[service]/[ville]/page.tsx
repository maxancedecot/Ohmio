import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, SERVICES, T, isLang, serviceBySlug, villeBySlug, villesFor } from "@/content/data";
import { company } from "@/content/company";
import { HeroArt } from "@/components/HeroArt";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteSection } from "@/components/QuoteSection";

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
  return {
    title: `${service.name[lang]} ${T[lang].inCity} ${ville.name}`,
    description: `${service.pitch[lang]} ${ville.name}.`,
    alternates: { canonical: `/${lang}/${service.slug[lang]}/${ville.slug}` },
  };
}

export default async function ServiceVillePage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, service, ville } = r;
  const t = T[lang];
  const phone = company().phoneRaw;
  const others = villesFor(lang).filter((v) => v.id !== ville.id);
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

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
      <section className="hero svc-hero">
        <div className="wrap">
          <div className="hero__panel">
            <HeroArt />
            <div className="hero__content">
              <span className="svc-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/icons/${service.icon}.svg`} alt="" width={32} height={32} />
              </span>
              <p className="eyebrow">{ville.name}</p>
              <h1 className="h-xl" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>{service.name[lang]} {t.inCity} {ville.name}</h1>
              <p className="lead">{service.pitch[lang]}</p>
              <div className="hero__ctas">
                <a className="btn btn--accent" href="#devis">{t.cta}</a>
                {phone ? <a className="btn btn--ghost-light" href={`tel:${phone.replace(/\s/g, "")}`}>{t.call}</a> : null}
              </div>
              <div className="chips"><span className="chip"><span className="chip__dot" aria-hidden="true" />{service.meta[lang]}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TODO contenu unique par page : prix locaux, réglementation (Wallonie/Flandre), délais, exemples de chantiers, FAQ. Voir le brief vitrine. */}

      <QuoteSection lang={lang} serviceId={service.id} villeName={ville.name} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="h-l" style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}>{t.servicesTitle}</h2></div>
          <div className="rail">
            {related.map((s) => <ServiceCard key={s.id} service={s} lang={lang} href={`/${lang}/${s.slug[lang]}/${ville.slug}`} />)}
          </div>
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--sapin-900)", marginBottom: 12 }}>{service.name[lang]} · {t.zonesTitle}</h3>
            <ul className="pills">
              {others.map((v) => <li key={v.id}><Link href={`/${lang}/${service.slug[lang]}/${v.slug}`}>{v.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
