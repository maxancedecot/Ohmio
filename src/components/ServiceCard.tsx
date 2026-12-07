import Link from "next/link";
import Image from "next/image";
import type { Service, Lang } from "@/content/data";

export function ServiceCard({ service, lang, href, cta }: { service: Service; lang: Lang; href: string; cta: string }) {
  return (
    <Link className="card" href={href}>
      <span className="card__icon"><Image src={`/icons/${service.icon}.svg`} alt="" width={26} height={26} /></span>
      <h3>{service.name[lang]}</h3>
      <p>{service.pitch[lang]}</p>
      <p className="card__meta">{service.meta[lang]}</p>
      <span className="card__link">{cta} →</span>
    </Link>
  );
}
