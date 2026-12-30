import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import SkipLink from "@/components/SkipLink";
import ScrollToTop from "@/components/ScrollToTop";
import PersistentPresenceRoot from "@/components/PersistentPresence";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_TITLE = "MAISON BLNDR · AI & Commerce Beheer voor webshops en MKB";
const SITE_DESCRIPTION =
  "AI & Commerce Beheer voor webshops en MKB-platforms: platform, agentic readiness, AI-workflows, security en governance voor een vast bedrag per maand. Je praat met Karl. Hij bouwt en beheert ook.";

export const metadata: Metadata = {
  metadataBase: new URL("https://maisonblender.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "MAISON BLNDR",
    "webshop beheer",
    "Shopify beheer",
    "WooCommerce beheer",
    "e-commerce beheer MKB",
    "agentic commerce",
    "Shopify UCP",
    "agentic readiness",
    "productdata kwaliteit",
    "AI-workflows beheer",
    "AI governance MKB",
    "EU AI Act artikel 50",
    "webshop onderhoud Sittard",
  ],
  authors: [{ name: "MAISON BLNDR", url: "https://maisonblender.com" }],
  alternates: {
    canonical: "https://maisonblender.com",
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Vast maandbedrag voor het beheer van je webshop of platform, inclusief agentic readiness, AI-workflows en praktische governance. Gevestigd in Sittard, actief door heel Nederland.",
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
      "Beheer van webshops en MKB-platforms voor een vast bedrag per maand. Eén aanspreekpunt: Karl.",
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
    id: "platform",
    name: "Platformbeheer voor webshops",
    description:
      "Maandelijks beheer van Shopify, WordPress/WooCommerce of een eigen platform: updates, beveiligingspatches, back-ups, monitoring en kleine aanpassingen.",
    serviceType: "Webshop- en platformbeheer",
  },
  {
    id: "agentic-readiness",
    name: "Agentic Readiness",
    description:
      "Maandelijkse controle of AI-agents een shop kunnen lezen en afrekenen: catalogus- en productdatakwaliteit, checkout- en feed-integriteit en de status van UCP en Shop MCP.",
    serviceType: "Agentic commerce monitoring",
  },
  {
    id: "ai-workflows",
    name: "Beheer van AI-workflows",
    description:
      "Beheer van kleine, begrensde AI-workflows voor webshops en MKB, met menselijke goedkeuring waar dat ertoe doet.",
    serviceType: "AI-workflowbeheer",
  },
  {
    id: "governance-security",
    name: "Governance & Security",
    description:
      "Praktische afspraken over rechten, goedkeuring, logging, dataroutes en transparantie (EU AI Act art. 50). Geen juridisch advies.",
    serviceType: "Praktische AI-governance en security",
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
        "MAISON BLNDR is een eenmanszaak in Sittard die webshops en MKB-platforms beheert voor een vast bedrag per maand: platform, agentic readiness, AI-workflows, security en governance.",
      foundingDate: "2024",
      founder: { "@type": "Person", name: "Karl Dreissen" },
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
        name: "AI & Commerce Beheer",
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
    <html lang="nl" className={`${inter.variable} h-full antialiased`}>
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
