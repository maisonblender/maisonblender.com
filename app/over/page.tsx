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
  title: "Over MAISON BLNDR: werkwijze en scope | MAISON BLNDR",
  description:
    "Hoe MAISON BLNDR werkt: bouwen en beheren door dezelfde partij, een vast aanspreekpunt, heldere scope per pakket en eerlijk over wat wel en niet past.",
  alternates: { canonical: "https://maisonblender.com/over" },
  openGraph: {
    title: "Over MAISON BLNDR | MAISON BLNDR",
    description: "Werkwijze en scope: wie bouwt, beheert ook.",
    url: "https://maisonblender.com/over",
  },
};

const stappen = [
  {
    titel: "Eerst kijken hoe het werk loopt",
    tekst:
      "We beginnen bij je processen en je bestaande systemen, niet bij een tool. In een beheergesprek van 30 minuten bepalen we of beheer past.",
  },
  {
    titel: "Bouwen of overnemen",
    tekst:
      "Een nieuw systeem bouwen we met een eigen offerte. Een bestaand systeem nemen we eerst grondig door voordat we het in beheer nemen.",
  },
  {
    titel: "Live, en we blijven",
    tekst:
      "Live zetten is het begin. Elke maand volgt dezelfde routine rond platform, agentic readiness, AI-workflows en governance, met een kort overzicht.",
  },
];

const doetWel = [
  "Operationele dashboards, klantportalen, boekings- en planningssystemen op maat",
  "AI-gedreven bedrijfsapplicaties, interne tools en workflowplatforms",
  "E-commerce: Shopify, WordPress/WooCommerce, koppelingen en agentic-commerce readiness",
  "Praktische afspraken over rechten, goedkeuring, logging, dataroutes en transparantie",
];

const doetNiet = [
  "Juridisch advies, certificering of formele audits",
  "Strategiedecks zonder bouw of beheer",
  "Eenmalig iets opleveren en dan verdwijnen: dit werk draait om beheer",
  "Beloftes over omzet of resultaten die we niet kunnen waarmaken",
];

export default function OverPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Over MAISON BLNDR"
        title="Wie bouwt, beheert ook."
        lead="MAISON BLNDR bouwt en beheert bedrijfssystemen, AI-workflows en e-commerce platforms vanuit Sittard, voor klanten door heel Nederland. Eén aanspreekpunt, geen overdracht tussen verkoop en uitvoering."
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
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Werkwijze</Eyebrow>
          <H2 className="max-w-3xl">Drie stappen, zonder omwegen.</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {stappen.map((s, i) => (
            <article key={s.titel} className="flex flex-col gap-3 border border-black/[0.08] bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">0{i + 1}</span>
              <h3 className="font-serif text-xl font-medium text-[#1f1f1f]">{s.titel}</h3>
              <p className="text-sm leading-relaxed text-[#575760]">{s.tekst}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Eerlijk over scope</Eyebrow>
          <H2 className="max-w-3xl">Wat MAISON BLNDR wel en niet doet.</H2>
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
            <Eyebrow dark>Bereikbaarheid</Eyebrow>
            <H2 dark>Afspraken vooraf, niet achteraf.</H2>
          </div>
          <Lead dark>
            Hoe we bereikbaar zijn, wat de reactietijden zijn en hoe vervanging bij afwezigheid
            werkt, bespreken we in het beheergesprek en leggen we vast voordat je iets tekent.
            Zo weet je vooraf waar je aan toe bent.
          </Lead>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Bedrijfsgegevens</Eyebrow>
            <H2>MAISON BLNDR, Sittard.</H2>
          </div>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            {[
              ["Adres", "Burg. Coonenplein 37, 6141BZ Sittard"],
              ["Telefoon", "+31 (0)46 207 5060"],
              ["E-mail", "info@maisonblender.com"],
              ["KvK / BTW", "14080126 / NL001832932B87"],
              ["Handelsnaam", "MAISON BLNDR is een handelsnaam van Applemooz"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 border-l-2 border-[#2b4a9c] pl-4">
                <dt className="text-xs uppercase tracking-widest text-[#575760]">{k}</dt>
                <dd className="font-medium text-[#1f1f1f]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand
        title="Een eerste gesprek over je systemen."
        text="30 minuten, zonder verplichting. Je hoort of beheer bij jouw situatie past."
      />
    </PageShell>
  );
}
