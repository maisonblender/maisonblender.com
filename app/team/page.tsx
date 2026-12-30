import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Over Karl: één specialist, direct contact | MAISON BLNDR",
  description:
    "MAISON BLNDR is een eenmanszaak. Je praat met Karl Dreissen. Hij bouwt en beheert ook. Geen overdracht, geen accountmanager, eerlijk over wat past en wat niet.",
  alternates: { canonical: "https://maisonblender.com/team" },
  openGraph: {
    title: "Over Karl | MAISON BLNDR",
    description: "Je praat met Karl. Hij bouwt en beheert ook.",
    url: "https://maisonblender.com/team",
  },
};

const doetWel = [
  "Beheer van webshops en MKB-platforms op Shopify, WordPress/WooCommerce en maatwerk",
  "Catalogus- en checkoutcontrole voor agentic readiness",
  "Kleine, begrensde AI-workflows bouwen en beheren, met menselijke goedkeuring",
  "Praktische afspraken over rechten, logging, dataroutes en transparantie",
];

const doetNiet = [
  "24/7 support of ploegendienst: er is één persoon",
  "Juridisch advies, certificering of formele audits",
  "Grote bouwprojecten met een team van tientallen mensen",
  "Eenmalig een website opleveren en dan verdwijnen: dit werk draait om beheer",
];

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Over Karl"
        title="Je praat met Karl. Hij bouwt en beheert ook."
        lead="MAISON BLNDR is een eenmanszaak in Sittard. Dat betekent dat degene die je beheergesprek voert, ook je shop beheert. Geen accountmanager, geen overdracht, geen ticket dat langs drie mensen gaat."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
            Plan een beheergesprek
          </PrimaryLink>
          <SecondaryLink href="tel:+31462075060" onDark>
            Bel +31 (0)46 207 5060
          </SecondaryLink>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex items-start gap-5">
            <div
              aria-hidden="true"
              className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#f2f3f5] text-xl font-semibold tracking-wide text-[#575760]"
            >
              KD
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#1f1f1f]">Karl Dreissen</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2b4a9c]">
                Eigenaar, MAISON BLNDR
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4 leading-relaxed text-[#575760]">
            <p>
              Karl werkt al ruim dertig jaar in webdevelopment en marketingtechnologie. Bij
              MAISON BLNDR bouwt en beheert hij webshops en platforms, en de AI-workflows die
              daaromheen draaien. Hij werkt onder meer met Shopify, WordPress, Next.js, n8n en
              modellen van Anthropic en OpenAI.
            </p>
            <p>
              Hij is ook degene die je belt, die je maandelijkse overzicht schrijft en die een
              storing oplost. Dat maakt de lijnen kort. Het betekent ook dat er grenzen zijn aan
              wat één persoon kan, en daar is hij liever eerlijk over dan optimistisch.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Eerlijk over scope</Eyebrow>
          <H2 className="max-w-3xl">Wat wel en niet bij één specialist past.</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-5 border border-black/[0.06] bg-white p-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#1f1f1f]">Doet MAISON BLNDR</h3>
            <CheckList items={doetWel} />
          </div>
          <div className="flex flex-col gap-5 border border-black/[0.06] bg-white p-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#1f1f1f]">Doet MAISON BLNDR niet</h3>
            <ul className="flex flex-col gap-3 text-sm leading-relaxed text-[#575760]">
              {doetNiet.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-[#575760]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow dark>De keerzijde</Eyebrow>
            <H2 dark>Bereikbaarheid bij afwezigheid.</H2>
          </div>
          <Lead dark>
            Eén persoon is op vakantie, ziek of bezet. Dat is het eerlijke nadeel van een
            eenmanszaak. Hoe afwezigheid en overdracht worden geregeld, bespreken we in het
            beheergesprek en leggen we vast voordat je iets tekent. Zo weet je vooraf waar je aan
            toe bent.
          </Lead>
        </div>
      </Section>

      <CtaBand
        title="Een eerste gesprek, direct met Karl."
        text="30 minuten, geen accountmanager en geen verplichting. Je hoort of beheer bij jouw situatie past."
      />
    </PageShell>
  );
}
