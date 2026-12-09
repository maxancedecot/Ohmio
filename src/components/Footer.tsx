import Link from "next/link";
import { SERVICES, T, cityPath, servicePath, villesFor, type Lang } from "@/content/data";
import { company } from "@/content/company";

// Le numéro d'entreprise (BCE) figure sur toutes les pages, comme le demande le brief vitrine.
// Il reprend les chiffres du numéro de TVA de company.ts. L'accès à la profession viendra ici quand Maxance l'aura fourni.
export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const c = company();
  const bce = c.vat.replace(/^BE\s*/i, "");
  return (
    <footer className="footer">
      <div className="wrap footer__inner footer__inner--4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ohmio-logo-blanc.svg" alt="Ohmio" width={132} height={35} />
          <p className="footer__legal">
            {c.name}<br />
            {lang === "fr" ? "BCE" : "KBO"} {bce} · {lang === "fr" ? "TVA" : "btw"} {c.vat}<br />
            {c.address}
          </p>
        </div>
        <div>
          <h2 className="footer__title">{t.navServices}</h2>
          <ul>
            {SERVICES.map((s) => <li key={s.id}><Link href={servicePath(lang, s)}>{s.name[lang]}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer__title">{t.allCities}</h2>
          <ul>
            {villesFor(lang).map((v) => <li key={v.id}><Link href={cityPath(v)}>{t.electricianIn} {v.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Contact</h2>
          <ul>
            <li><a href={`tel:${c.phoneRaw.replace(/\s/g, "")}`}>{c.phone}</a></li>
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><Link href={`/${lang}/mentions-legales`}>{t.legal}</Link></li>
            <li><Link href={`/${lang}/confidentialite`}>{t.privacy}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
