import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { LANGS, T, isLang } from "@/content/data";
import { company } from "@/content/company";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-jakarta", display: "swap" });

// Titre par défaut dans la langue de la page (sert aux pages sans titre propre, comme la page 404).
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l = isLang(lang) ? lang : "fr";
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    icons: { icon: "/favicon.svg" },
    title: { default: `Ohmio · ${T[l].tagline}`, template: "%s · Ohmio" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const phone = company().phoneRaw;
  return (
    <html lang={lang === "fr" ? "fr-BE" : "nl-BE"} className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <Header lang={lang} phone={phone} />
        <main className="page-pad">{children}</main>
        <Footer lang={lang} />
        <MobileBar lang={lang} phone={phone} />
      </body>
    </html>
  );
}
