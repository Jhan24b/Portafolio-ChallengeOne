import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Text, Shantell_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { LANGS, type Lang, PROFILE, pendingSamples } from "@/lib/content";
import "../globals.css";

const heading = Red_Hat_Display({ subsets: ["latin"], variable: "--font-heading" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

const notes = Shantell_Sans({ subsets: ["latin"], weight: "500", variable: "--font-notes" });

interface Props {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

const isLang = (value: string): value is Lang => (LANGS as string[]).includes(value);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = `${PROFILE.name} | ${PROFILE.role[lang]}`;
  const description = PROFILE.intro[lang];
  const isPreview = pendingSamples().length > 0;

  return {
    metadataBase: new URL("https://jhandev.vercel.app"),
    title,
    description,
    alternates: { canonical: `/${lang}`, languages: { es: "/es", en: "/en" } },
    openGraph: { type: "website", locale: lang === "es" ? "es_PE" : "en_US", url: `/${lang}`, title, description },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/darkerLogo.png" },
    robots: { index: !isPreview, follow: !isPreview },
  };
}

// Se ejecuta antes de pintar para que el modo oscuro no parpadee al cargar.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={`${heading.variable} ${text.variable} ${notes.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-[1.0625rem]">{children}</body>
    </html>
  );
}
