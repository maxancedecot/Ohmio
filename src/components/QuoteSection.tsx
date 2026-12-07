import { T, type Lang } from "@/content/data";
import { QuoteForm } from "@/components/QuoteForm";

export function QuoteSection({ lang, serviceId, villeName }: { lang: Lang; serviceId?: string; villeName?: string }) {
  const t = T[lang];
  return (
    <section className="section" id="devis">
      <div className="wrap">
        <div className="quote">
          <div className="quote__intro">
            <p className="eyebrow">{t.ctaShort}</p>
            <h2 className="h-l">{t.formTitle}</h2>
            <p className="lead">{t.formIntro}</p>
          </div>
          <QuoteForm lang={lang} serviceId={serviceId} villeName={villeName} />
        </div>
      </div>
    </section>
  );
}
