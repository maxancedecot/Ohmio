import type { MetadataRoute } from "next";
import { LANGS, SERVICES, VILLES, cityPath, servicePath, serviceVillePath, villesFor } from "@/content/data";
import { isIndexable } from "@/content/local";

// Seules les pages proposées à Google figurent ici. Les pages service × ville sans contenu local
// sont en « noindex » (voir src/content/local.ts) et n'y apparaissent qu'une fois ce contenu ajouté.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const both = (path: (l: "fr" | "nl") => string) => ({
    languages: { "fr-BE": `${base}${path("fr")}`, "nl-BE": `${base}${path("nl")}`, "x-default": `${base}${path("fr")}` },
  });

  const home = LANGS.map((lang) => ({ url: `${base}/${lang}`, priority: 1, alternates: both((l) => `/${l}`) }));
  const services = LANGS.flatMap((lang) =>
    SERVICES.map((s) => ({ url: `${base}${servicePath(lang, s)}`, priority: 0.9, alternates: both((l) => servicePath(l, s)) }))
  );
  const villes = VILLES.map((v) => ({ url: `${base}${cityPath(v)}`, priority: 0.8 }));
  const local = LANGS.flatMap((lang) =>
    SERVICES.flatMap((s) => villesFor(lang).filter((v) => isIndexable(s.id, v.id)).map((v) => ({ url: `${base}${serviceVillePath(lang, s, v)}`, priority: 0.7 })))
  );
  const legal = LANGS.flatMap((lang) => [
    { url: `${base}/${lang}/mentions-legales`, priority: 0.2 },
    { url: `${base}/${lang}/confidentialite`, priority: 0.2 },
  ]);
  return [...home, ...services, ...villes, ...local, ...legal];
}
