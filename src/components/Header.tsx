import Link from "next/link";
import Image from "next/image";
import { T, type Lang } from "@/content/data";

export function Header({ lang }: { lang: Lang }) {
  const other: Lang = lang === "fr" ? "nl" : "fr";
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href={`/${lang}`} aria-label="Ohmio, accueil">
          <Image src="/ohmio-logo-sapin.svg" alt="Ohmio" width={128} height={34} priority />
        </Link>
        <nav className="header__nav" aria-label="Navigation principale">
          <Link className="header__lang" href={`/${other}`} hrefLang={other}>{other.toUpperCase()}</Link>
          <a className="btn btn--accent btn--sm" href="#devis">{T[lang].cta}</a>
        </nav>
      </div>
    </header>
  );
}
