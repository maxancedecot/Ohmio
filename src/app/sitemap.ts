import type { MetadataRoute } from "next";
import { LANGS, SERVICES, villesFor } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const home = LANGS.map((lang) => ({ url: `${base}/${lang}`, priority: 1 }));
  const pages = LANGS.flatMap((lang) =>
    SERVICES.flatMap((s) => villesFor(lang).map((v) => ({ url: `${base}/${lang}/${s.slug[lang]}/${v.slug}`, priority: 0.8 })))
  );
  return [...home, ...pages];
}
