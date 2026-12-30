import type { Metadata } from "next";
import Link from "next/link";
import {
  PageShell,
  PageHero,
  Section,
  Eyebrow,
  H2,
  Lead,
  CheckList,
  CtaBand,
  PrimaryLink,
  SecondaryLink,
  BEHEERGESPREK_HREF,
} from "@/components/site";
import { systemCategories } from "@/lib/beheer";

export const metadata: Metadata = {
  title: "Systemen: dashboards, portalen, AI-bedrijfsapplicaties en e-commerce | MAISON BLNDR",
  description:
    "Wat MAISON BLNDR bouwt en beheert: operationele dashboards, klantportalen, boekings- en planningssystemen, AI-gedreven bedrijfsapplicaties en e-commerce platforms met meer dan 15 jaar ervaring.",
  alternates: { canonical: "https://maisonblender.com/systemen" },
  openGraph: {
    title: "Systemen | MAISON BLNDR",
    description:
      "Dashboards, klantportalen, planningssystemen, AI-bedrijfsapplicaties en e-commerce, gebouwd en vast beheerd.",
    url: "https://maisonblender.com/systemen",
  },
};

export default function SystemenPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Wat wij bouwen en beheren"
        title="Maatwerksystemen, AI-platforms en e-commerce."
        lead="MAISON BLNDR bouwt systemen waar bedrijven dagelijks mee werken, en beheert ze daarna voor een vast bedrag per maand. E-commerce is een vakgebied waar we meer dan 15 jaar ervaring mee hebben, en niet het enige."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
            Plan een beheergesprek
          </PrimaryLink>
          <SecondaryLink href="/beheer" onDark>
            Hoe het beheer werkt
          </SecondaryLink>
        </div>
      </PageHero>

      {systemCategories.map((c, i) => (
        <Section key={c.slug} id={c.slug} tone={i % 2 === 0 ? "white" : "light"}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="flex flex-col gap-4">
              <Eyebrow>Categorie {c.nummer}</Eyebrow>
              <H2>{c.titel}</H2>
              <Lead>{c.korte}</Lead>
              <p className="text-sm leading-relaxed text-[#575760]">
                <span className="font-semibold text-[#1f1f1f]">Past bij: </span>
                {c.voor}
              </p>
              {c.slug === "ecommerce" && (
                <Link
                  href="/agentic-readiness"
                  className="text-sm font-semibold text-[#2b4a9c] underline-offset-4 hover:underline"
                >
                  Lees over Agentic Readiness →
                </Link>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1f1f]">
                Voorbeelden van wat het kan zijn
              </p>
              <CheckList items={c.voorbeelden} />
            </div>
          </div>
        </Section>
      ))}

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow dark>Zonder klantnamen</Eyebrow>
            <H2 dark>Beschreven op wat het kan, niet op wie het gebruikt.</H2>
          </div>
          <Lead dark>
            Klantnamen en projecten staan hier niet, tenzij een klant daar zelf mee instemt.
            Wil je weten of wij iets vergelijkbaars hebben gebouwd als wat jij nodig hebt, dan
            bespreken we dat in een beheergesprek.
          </Lead>
        </div>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
