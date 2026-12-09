import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LANGS } from "@/content/data";

// Une image par langue, générée à la compilation.
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Image d'aperçu (Facebook, WhatsApp, LinkedIn…) : le logo blanc officiel sur fond sapin-900,
// une combinaison autorisée par le design system. Le logo est repris tel quel depuis public/, jamais retapé.
export const alt = "Ohmio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const svg = await readFile(join(process.cwd(), "public/ohmio-logo-blanc.svg"));
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  // viewBox du logo : 2892,2 × 770.
  const width = 640;
  const height = Math.round((width * 770) / 2892.2);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0E3B34" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={width} height={height} alt="Ohmio" />
      </div>
    ),
    size
  );
}
