// File: app/sitemap.ts
// Purpose: Dynamische sitemap voor maisonblender.com, geserveerd op /sitemap.xml.
//
// Bronnen:
//   - staticPages hieronder (alle live routes; /diensten/*, /studio, /team en /sessies redirecten en horen hier niet in)
//   - lib/kennisbank.ts → /labs/kennisbank/[slug]
//
// `BUILD_TIME` geeft `lastModified` één waarde per build, zodat caching en SEO-signalen consistent blijven.

import type { MetadataRoute } from "next";
import { kennisbankPosts, lastModifiedDate } from "@/lib/kennisbank";

const SITE_URL = "https://maisonblender.com";
const BUILD_TIME = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const kennisbankEntries: MetadataRoute.Sitemap = kennisbankPosts.map((p) => ({
    url: `${SITE_URL}/labs/kennisbank/${p.slug}`,
    lastModified: lastModifiedDate(p),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/systemen`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/beheer`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/agentic-readiness`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/governance`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/strategiegesprek`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/over`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/quickscan`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/toegankelijkheidsaudit`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/brand-ambassador`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/eu-ai-act`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/labs`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/labs/kennisbank`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/labs/tools-vergelijker`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/labs/prompt-starter-kit`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/labs/nieuwsbrief`, lastModified: BUILD_TIME, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/privacybeleid`, lastModified: BUILD_TIME, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/toegankelijkheidsverklaring`, lastModified: BUILD_TIME, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [...staticPages, ...kennisbankEntries];
}
