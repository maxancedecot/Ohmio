"use client";

import { useEffect, useState } from "react";
import { T, type Lang } from "@/content/data";

// Barre d'action fixe en bas d'écran sur mobile. Elle se cache quand les boutons du héros ou le formulaire de devis sont visibles.
export function MobileBar({ lang, phone }: { lang: Lang; phone?: string }) {
  const t = T[lang];
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const targets = [document.querySelector(".hero__ctas"), document.getElementById("devis")].filter((el): el is Element => !!el);
    if (!targets.length) return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setHidden([...visible.values()].some(Boolean));
    }, { threshold: 0.05 });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mbar" data-hidden={hidden}>
      {phone ? (
        <a className="btn mbar__call" href={`tel:${phone.replace(/\s/g, "")}`} aria-label={t.call}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.2 4h3.3l1.6 4-2 1.5a11 11 0 0 0 6.4 6.4l1.5-2 4 1.6v3.3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.2 6.2 2 2 0 0 1 5.2 4z" /></svg>
        </a>
      ) : null}
      <a className="btn btn--accent" href="#devis">{t.cta}</a>
    </div>
  );
}
