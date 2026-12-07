import Link from "next/link";
import Image from "next/image";
import { T, type Lang } from "@/content/data";

export function Footer({ lang }: { lang: Lang }) {
  const c = {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Ohmio",
    bce: process.env.NEXT_PUBLIC_COMPANY_BCE || "[NUMÉRO BCE]",
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "[ADRESSE]",
    phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "[TÉLÉPHONE]",
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "[E-MAIL]",
  };
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Image src="/ohmio-logo-blanc.svg" alt="Ohmio" width={120} height={32} />
          <p className="footer__legal">{c.name} · BCE {c.bce} · {c.address}</p>
        </div>
        <div>
          <p style={{ margin: 0 }}>{c.phone} · {c.email}</p>
          <p className="footer__legal"><Link href={`/${lang}/mentions-legales`}>{T[lang].legal}</Link></p>
        </div>
      </div>
    </footer>
  );
}
