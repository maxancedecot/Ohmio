import Link from "next/link";
import type { Service, Lang } from "@/content/data";
import { filled } from "@/lib/seo";

export function ServiceCard({ service, lang, href, feature = false }: { service: Service; lang: Lang; href: string; feature?: boolean }) {
  const meta = filled(service.meta[lang]);
  return (
    <Link className={`tile${feature ? " tile--feature" : ""}`} href={href}>
      <span className="tile__icon">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/icons/${service.icon}.svg`} alt="" width={28} height={28} style={feature ? { filter: "brightness(0) invert(1)" } : undefined} />
      </span>
      <span className="tile__go" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
      <h3>{service.name[lang]}</h3>
      <p>{service.pitch[lang]}</p>
      {meta ? <p className="tile__meta">{meta}</p> : null}
    </Link>
  );
}
