import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  Section,
  Eyebrow,
  H2,
  Lead,
  CheckList,
  PrimaryLink,
  SecondaryLink,
  BEHEERGESPREK_HREF,
} from "@/components/site";

export const metadata: Metadata = {
  title: "Beheer & Governance Intake | MAISON BLNDR",
  description:
    "Gratis intake van ongeveer tien minuten: hoe worden je webshop, platform of bedrijfssysteem nu beheerd, welke AI zet je in en welke afspraken ontbreken? Je krijgt een praktisch overzicht met verbeterpunten.",
  alternates: { canonical: "https://maisonblender.com/quickscan" },
  openGraph: {
    title: "Beheer & Governance Intake | MAISON BLNDR",
    description:
      "Tien minuten, 22 vragen: hoe staan je systemen ervoor qua beheer, data en AI-afspraken?",
    url: "https://maisonblender.com/quickscan",
  },
};

const themas = [
  { nr: "01", titel: "Bedrijfsprofiel", sub: "Platform, omvang en hoe digitaal je werkt" },
  { nr: "02", titel: "Waar het schuurt", sub: "Terugkerend werk, tijdverlies en urgentie" },
  { nr: "03", titel: "Data, systemen en koppelingen", sub: "Welke systemen je gebruikt, datakwaliteit en gevoelige gegevens" },
  { nr: "04", titel: "Afspraken en governance", sub: "Beleid, kennis in het team, EU AI Act en risico's" },
  { nr: "05", titel: "Wat je wilt bereiken", sub: "Budget en tempo waarin je wilt verbeteren" },
];

export default function QuickscanPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gratis · ongeveer 10 minuten · 22 vragen"
        title="Beheer & Governance Intake"
        lead="Een praktische intake voor webshops, platforms en bedrijfssystemen in het MKB. Je vult in hoe het beheer nu loopt, welke AI of automatisering je gebruikt en welke afspraken er zijn. Je krijgt een overzicht met eerste verbeterpunten."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href="/quickscan/scan" onDark>
            Start de intake
          </PrimaryLink>
          <SecondaryLink href={BEHEERGESPREK_HREF} onDark>
            Liever direct praten? Beheergesprek
          </SecondaryLink>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Wat je krijgt</Eyebrow>
            <H2>Een lijst om mee aan de slag te gaan.</H2>
            <Lead>
              Geen rapport vol algemeenheden. Je antwoorden worden verwerkt tot een overzicht van
              waar het beheer en de afspraken sterk of zwak zijn, met eerste verbeterpunten.
            </Lead>
          </div>
          <CheckList
            items={[
              "Een score voor jouw situatie, ter oriëntatie en niet als keurmerk",
              "Drie eerste verbeterpunten met een indicatie van de tijdswinst, gerekend op basis van je eigen antwoorden",
              "Een blik op risico's rond privacy, data en de EU AI Act",
              "Of je team klaar is om AI en automatisering echt te gebruiken",
              "Een samenvatting per e-mail als je dat wilt",
            ]}
          />
        </div>
      </Section>

      <Section tone="dark">
        <div className="mb-10 flex flex-col gap-4">
          <Eyebrow dark>Vijf thema&apos;s</Eyebrow>
          <H2 dark>Waar de intake over gaat.</H2>
        </div>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {themas.map((p) => (
            <div key={p.nr} className="flex flex-col gap-2 bg-[#1f1f1f] p-6">
              <span className="font-mono text-xs text-white/40">{p.nr}</span>
              <span className="font-semibold text-white">{p.titel}</span>
              <span className="text-xs leading-relaxed text-white/60">{p.sub}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-4">
          <Eyebrow>Goed om te weten</Eyebrow>
          <H2>Een eerste indruk, geen oordeel.</H2>
          <Lead>
            De intake rekent met wat je zelf invult en is bedoeld als gespreksstof. Het
            overzicht is geen juridisch advies en geen audit. De uitkomsten bespreken we graag in
            een beheergesprek.
          </Lead>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <PrimaryLink href="/quickscan/scan">Start de intake</PrimaryLink>
            <SecondaryLink href="/governance">Lees eerst over governance</SecondaryLink>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
