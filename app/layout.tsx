import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import SkipLink from "@/components/SkipLink";
import ScrollToTop from "@/components/ScrollToTop";
import PersistentPresenceRoot from "@/components/PersistentPresence";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const SITE_TITLE = "MAISON BLNDR · Maatwerksystemen, AI-platforms en e-commerce, vast beheerd";
const SITE_DESCRIPTION =
  "MAISON BLNDR bouwt en beheert operationele dashboards, klantportalen, AI-gedreven bedrijfsapplicaties en e-commerce platforms, met meer dan 15 jaar e-commerce-ervaring. Beheer voor een vast bedrag per maand, met praktische AI-governance.";

export const metadata: Metadata = {
  metadataBase: new URL("https://maisonblender.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "MAISON BLNDR",
    "maatwerk software",
    "operationele dashboards",
    "klantportaal",
    "planningssysteem",
    "AI bedrijfsapplicaties",
    "workflowplatform",
    "webshop beheer",
    "Shopify beheer",
    "e-commerce beheer",
    "agentic commerce",
    "Shopify UCP",
    "agentic readiness",
    "productdata kwaliteit",
    "AI-workflows beheer",
    "AI governance MKB",
    "EU AI Act artikel 50",
    "systeembeheer Sittard",
  ],
  authors: [{ name: "MAISON BLNDR", url: "https://maisonblender.com" }],
  alternates: {
    canonical: "https://maisonblender.com",
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Dashboards, portalen, AI-workflows en webshops, gebouwd en vast beheerd voor een maandbedrag. Inclusief agentic-commerce readiness en praktische governance. Gevestigd in Sittard, actief door heel Nederland.",
    url: "https://maisonblender.com",
    siteName: "MAISON BLNDR",
    locale: "nl_NL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Maatwerksystemen, AI-workflows en e-commerce, gebouwd en beheerd voor een vast bedrag per maand.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const pillarServices = [
  {
    id: "dashboards-portalen",
    name: "Operationele dashboards, klantportalen en planningssystemen",
    description:
      "Maatwerk operationele dashboards, klantportalen en boekings- of planningssystemen, gebouwd en maandelijks beheerd.",
    serviceType: "Maatwerksoftware en systeembeheer",
  },
  {
    id: "ai-bedrijfsapplicaties",
    name: "AI-gedreven bedrijfsapplicaties en workflowplatforms",
    description:
      "Interne tools en workflowplatforms met AI en menselijke goedkeuring, onder meer voor bouw, techniek en zakelijke dienstverlening.",
    serviceType: "AI-bedrijfsapplicaties en workflowbeheer",
  },
  {
    id: "ecommerce",
    name: "E-commerce platforms, Shopify en agentic commerce",
    description:
      "Webshops, Shopify-omgevingen en commerce-koppelingen met meer dan 15 jaar ervaring, inclusief maandelijkse controle van catalogus, checkout en agentic-commerce readiness (UCP, Shop MCP).",
    serviceType: "E-commerce beheer en agentic commerce readiness",
  },
  {
    id: "beheer",
    name: "Maandelijks beheer voor een vast bedrag",
    description:
      "Platform & applicaties, agentic readiness voor webshops, AI-workflows en praktische governance & security (rechten, goedkeuring, logging, dataroutes, EU AI Act art. 50). Geen juridisch advies.",
    serviceType: "Beheer en praktische AI-governance",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": "https://maisonblender.com/#organization",
      name: "MAISON BLNDR",
      url: "https://maisonblender.com",
      logo: "https://maisonblender.com/maison-blender-logo-black.svg",
      description:
        "MAISON BLNDR bouwt en beheert operationele dashboards, klantportalen, AI-gedreven bedrijfsapplicaties en e-commerce platforms vanuit Sittard, met meer dan 15 jaar e-commerce-ervaring en beheer voor een vast bedrag per maand.",
      foundingDate: "2024",
      email: "info@maisonblender.com",
      telephone: "+31462075060",
      vatID: "NL001832932B87",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Burg. Coonenplein 37",
        postalCode: "6141BZ",
        addressLocality: "Sittard",
        addressRegion: "Limburg",
        addressCountry: "NL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 51.0043,
        longitude: 5.8727,
      },
      areaServed: [
        { "@type": "Country", name: "Nederland" },
        {
          "@type": "State",
          name: "Limburg",
          sameAs: "https://en.wikipedia.org/wiki/Limburg_(Netherlands)",
        },
        { "@type": "City", name: "Sittard" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:30",
        },
      ],
      knowsAbout: [
        "Maatwerksoftware",
        "Operationele dashboards",
        "Klantportalen",
        "Boekings- en planningssystemen",
        "AI-bedrijfsapplicaties",
        "Workflowplatforms",
        "Shopify",
        "WooCommerce",
        "WordPress",
        "Next.js",
        "Agentic commerce",
        "Universal Commerce Protocol (UCP)",
        "Productdata en catalogkwaliteit",
        "AI-workflows",
        "n8n",
        "Anthropic Claude",
        "OpenAI",
        "AVG",
        "EU AI Act",
        "WCAG 2.1 AA",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Systemen en beheer",
        itemListElement: pillarServices.map((p) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: p.name },
        })),
      },
      sameAs: ["https://www.linkedin.com/company/maisonblender"],
    },
    {
      "@type": "WebSite",
      "@id": "https://maisonblender.com/#website",
      url: "https://maisonblender.com",
      name: "MAISON BLNDR",
      description: SITE_DESCRIPTION,
      publisher: { "@id": "https://maisonblender.com/#organization" },
      inLanguage: "nl-NL",
    },
    {
      "@type": "WebPage",
      "@id": "https://maisonblender.com/#webpage",
      url: "https://maisonblender.com",
      name: SITE_TITLE,
      isPartOf: { "@id": "https://maisonblender.com/#website" },
      about: { "@id": "https://maisonblender.com/#organization" },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#hero-description"],
      },
      inLanguage: "nl-NL",
    },
    ...pillarServices.map((p) => ({
      "@type": "Service",
      "@id": `https://maisonblender.com/#service-${p.id}`,
      name: p.name,
      description: p.description,
      provider: { "@id": "https://maisonblender.com/#organization" },
      areaServed: { "@type": "Country", name: "Nederland" },
      serviceType: p.serviceType,
    })),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${dmSans.variable} ${sourceSerif.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ScrollToTop />
        <SkipLink />
        <GoogleAnalytics />
        <CookieBanner />
        <PersistentPresenceRoot>{children}</PersistentPresenceRoot>
      </body>
    </html>
  );
}
