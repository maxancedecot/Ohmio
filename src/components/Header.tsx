"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICES, T, type Lang } from "@/content/data";

// Page équivalente dans l'autre langue : même service, même page légale, sinon l'accueil.
// Les pages ville et service × ville n'ont pas d'équivalent (villes différentes par langue).
function otherLangPath(pathname: string, lang: Lang, other: Lang) {
  const [, , seg, sub] = pathname.split("/");
  if (!seg) return `/${other}`;
  if (seg === "mentions-legales" || seg === "confidentialite") return `/${other}/${seg}`;
  const s = SERVICES.find((x) => x.slug[lang] === seg);
  if (s && !sub) return `/${other}/${s.slug[other]}`;
  return `/${other}`;
}

export function Header({ lang, phone }: { lang: Lang; phone?: string }) {
  const t = T[lang];
  const other: Lang = lang === "fr" ? "nl" : "fr";
  const [open, setOpen] = useState(false);
  const otherHref = otherLangPath(usePathname() ?? "", lang, other);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [
    { href: `/${lang}#services`, label: t.navServices },
    { href: `/${lang}#etapes`, label: t.navHow },
    { href: `/${lang}#immobilier`, label: t.navRealty },
    { href: `/${lang}#zones`, label: t.navZones },
  ];

  return (
    <>
      <header className="header">
        <div className="wrap header__inner">
          <Link className="header__logo" href={`/${lang}`} aria-label="Ohmio" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ohmio-logo-sapin.svg" alt="Ohmio" width={120} height={32} />
          </Link>
          <nav className="header__nav" aria-label={t.navLabel}>
            {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="header__right">
            <Link className="header__lang" href={otherHref} hrefLang={other}>{other.toUpperCase()}</Link>
            <a className="btn btn--accent btn--sm" href="#devis" onClick={() => setOpen(false)}>{t.ctaShort}</a>
            <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? t.close : t.menu} onClick={() => setOpen((o) => !o)}>
              {open ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div className="menu" id="menu">
          {links.map((l) => <a key={l.href} className="menu__link" href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          <div className="menu__foot">
            <a className="btn btn--accent" href="#devis" onClick={() => setOpen(false)}>{t.cta}</a>
            {phone ? <a className="btn btn--dark" href={`tel:${phone.replace(/\s/g, "")}`}>{t.call}</a> : null}
            <Link className="btn btn--light" style={{ border: "1.5px solid var(--border)" }} href={otherHref} hrefLang={other} onClick={() => setOpen(false)}>{other === "nl" ? "Nederlands" : "Français"}</Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
