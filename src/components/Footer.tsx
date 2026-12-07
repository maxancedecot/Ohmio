import Link from "next/link";
import { SERVICES, T, villesFor, type Lang } from "@/content/data";
import { company } from "@/content/company";

export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const c = company();
  const first = villesFor(lang)[0];
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ohmio-logo-blanc.svg" alt="Ohmio" width={132} height={35} />
          <p className="footer__legal">{c.name} · TVA {c.vat}<br />{c.address}</p>
        </div>
        <div>
          <h4>{t.navServices}</h4>
          <ul>
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.id}><Link href={`/${lang}/${s.slug[lang]}/${first.slug}`}>{s.name[lang]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={`tel:${c.phoneRaw.replace(/\s/g, "")}`}>{c.phone}</a></li>
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><Link href={`/${lang}/mentions-legales`}>{t.legal}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
