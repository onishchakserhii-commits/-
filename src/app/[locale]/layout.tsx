import "../../styles/globals.css";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Navbar from "@/components/Navbar";
import { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const titles: Record<string, string> = {
    fr: "Pilot Ai Studio | Sites Web IA & Automatisation en Suisse",
    en: "Pilot Ai Studio | AI Websites & Automation in Switzerland",
    ua: "Pilot Ai Studio | ШІ-сайти та автоматизація у Швейцарії",
  };

  const descriptions: Record<string, string> = {
    fr: "Nous créons des sites web IA rapides et des systèmes d'automatisation autonomes pour les entreprises locales en Suisse. Basés à Montreux.",
    en: "We create fast AI websites and autonomous automation systems for local businesses in Switzerland. Based in Montreux.",
    ua: "Ми створюємо швидкі ШІ-сайти та автономні системи автоматизації для локального бізнесу у Швейцарії. Базуємося в Монтре.",
  };

  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
      type: "website",
      locale: locale,
      url: `https://pilotai.studio/${locale}`,
      siteName: "Pilot Ai Studio",
    },
    alternates: {
      languages: {
        "fr-CH": "/fr",
        "en-US": "/en",
        "uk-UA": "/ua",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Pilot Ai Studio",
    "image": "https://pilotai.studio/logo.png",
    "@id": "",
    "url": "https://pilotai.studio",
    "telephone": "+41000000000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Grand Rue",
      "addressLocality": "Montreux",
      "postalCode": "1820",
      "addressRegion": "Vaud",
      "addressCountry": "CH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 46.4312,
      "longitude": 6.9106
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <html lang={locale} className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
