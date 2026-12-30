import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PageHero, Section, CtaBand } from "@/components/site";

export const metadata: Metadata = {
  title: "EU AI Act en de AI Omnibus (2026): wat betekent het voor je webshop | MAISON BLNDR",
  description:
    "Overzicht van de EU AI Act na de AI Omnibus-verordening (EU) 2026/1744: transparantieplicht art. 50 sinds 2 augustus 2026, uitgestelde data voor hoog-risico AI, en wat dat praktisch betekent voor MKB.",
  alternates: { canonical: "https://maisonblender.com/eu-ai-act" },
  openGraph: {
    title: "EU AI Act en de AI Omnibus (2026) | MAISON BLNDR",
    description:
      "Wat nu geldt, wat is uitgesteld en wat dat betekent voor MKB en webshops. Informatief, geen juridisch advies.",
    url: "https://maisonblender.com/eu-ai-act",
  },
  robots: { index: true, follow: true },
};

const lastUpdated = "30 december 2026";

const timeline: { datum: string; wat: string }[] = [
  {
    datum: "1 augustus 2024",
    wat: "De AI Act (Verordening (EU) 2024/1689) treedt in werking.",
  },
  {
    datum: "2 februari 2025",
    wat: "Verboden AI-praktijken en de verplichting tot AI-geletterdheid (artikel 4) gelden.",
  },
  {
    datum: "2 augustus 2025",
    wat: "Regels voor GPAI-modellen en de governance-structuur gelden.",
  },
  {
    datum: "27 juli 2026",
    wat: "De AI Omnibus-verordening (EU) 2026/1744 treedt in werking en past de tijdlijn en enkele verplichtingen van de AI Act aan.",
  },
  {
    datum: "2 augustus 2026",
    wat: "De transparantieregels van artikel 50 zijn afdwingbaar. Wie AI inzet die met mensen communiceert, moet dat kenbaar maken.",
  },
  {
    datum: "2 december 2027",
    wat: "Hoog-risico AI-systemen uit Bijlage III (onder meer werving, onderwijs, krediet) gaan vanaf deze datum gelden. Eerder stond hier 2 augustus 2026.",
  },
  {
    datum: "2 augustus 2028",
    wat: "Hoog-risico AI als veiligheidscomponent in producten onder bestaande EU-productwetgeving (Bijlage I) gaat vanaf deze datum gelden. Eerder stond hier 2 augustus 2027.",
  },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold tracking-tight text-[#1f1f1f]">{title}</h2>
      <div className="flex flex-col gap-4 leading-relaxed text-[#575760]">{children}</div>
    </div>
  );
}

function Item({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[1.25rem_1fr] gap-x-2">
      <span aria-hidden="true" className="text-[#575760]">
        —
      </span>
      <span>
        <strong className="text-[#1f1f1f]">{term}</strong> {children}
      </span>
    </li>
  );
}

export default function EuAiActPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Kennispagina · Regelgeving"
        title="EU AI Act en de AI Omnibus: wat geldt er nu?"
        lead="Een nuchter overzicht voor webshops en MKB, bijgewerkt voor de AI Omnibus-verordening van 2026. Informatief, geen juridisch advies."
      >
        <p className="text-sm text-white/60">Laatst bijgewerkt: {lastUpdated}</p>
      </PageHero>

      <Section tone="white">
        <div className="mx-auto flex max-w-3xl flex-col gap-12">
          <Block title="Waar het om gaat">
            <p>
              De EU AI Act (Verordening (EU) 2024/1689) is de Europese AI-wet. Ze werkt met
              risicocategorieën: hoe groter het risico van een toepassing, des te zwaarder de
              eisen. Voor de meeste webshops en MKB-bedrijven zijn drie dingen relevant: weten
              wat je aan AI gebruikt, mensen informeren die met AI praten, en AI-geletterdheid in
              je team.
            </p>
            <p>
              In 2026 is de AI Act aangepast door de AI Omnibus-verordening (EU) 2026/1744, die op
              27 juli 2026 in werking trad. De belangrijkste gevolgen voor de tijdlijn staan
              hieronder.
            </p>
            <p>
              <strong className="text-[#1f1f1f]">De AVG blijft altijd gelden.</strong> Zodra een
              AI-toepassing persoonsgegevens verwerkt, gelden de privacyregels naast de AI Act.
            </p>
          </Block>

          <Block title="Tijdlijn">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <caption className="sr-only">Tijdlijn van de EU AI Act inclusief de AI Omnibus</caption>
                <thead>
                  <tr className="border-b border-black/[0.08]">
                    <th scope="col" className="py-3 pr-6 text-left text-xs font-semibold uppercase tracking-widest text-[#575760]">
                      Datum
                    </th>
                    <th scope="col" className="py-3 text-left text-xs font-semibold uppercase tracking-widest text-[#575760]">
                      Wat geldt
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {timeline.map((t) => (
                    <tr key={t.datum}>
                      <th scope="row" className="whitespace-nowrap py-3 pr-6 text-left align-top font-medium text-[#1f1f1f]">
                        {t.datum}
                      </th>
                      <td className="py-3 leading-relaxed">{t.wat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              Controleer bij twijfel altijd de geconsolideerde tekst op EUR-Lex. Details van
              overgangsregelingen kunnen per artikel verschillen.
            </p>
          </Block>

          <Block title="De vier risicocategorieën">
            <ul className="flex flex-col gap-3">
              <Item term="Verboden praktijken:">
                zoals sociale scoring en bepaalde vormen van manipulatie of biometrische surveillance.
                Deze verboden gelden sinds 2 februari 2025.
              </Item>
              <Item term="Hoog risico:">
                AI in gevoelige domeinen zoals werving en selectie, onderwijs en kredietbeoordeling,
                en AI als veiligheidscomponent in gereguleerde producten. Zware eisen, die dankzij de
                Omnibus later ingaan (zie de tijdlijn).
              </Item>
              <Item term="Transparantieplichten (art. 50):">
                AI die met mensen communiceert, zoals een chatbot of voice-assistent, moet dat
                kenbaar maken. Ook voor AI-gegenereerde of -bewerkte content gelden
                transparantieregels.
              </Item>
              <Item term="Minimaal risico:">
                de meeste toepassingen, zoals spamfilters of interne hulpmiddelen. Geen specifieke
                AI Act-verplichtingen, andere wetgeving zoals de AVG blijft wel gelden.
              </Item>
            </ul>
          </Block>

          <Block title="Wat dit praktisch betekent voor een webshop">
            <ul className="flex flex-col gap-3">
              <Item term="Chatbot of voice-assistent op je site?">
                Laat bij het begin zien dat het AI is. Zo doet MAISON BLNDR dat ook in de{" "}
                <Link href="/brand-ambassador" className="text-[#2b4a9c] underline underline-offset-2">
                  Brand Presence-demo
                </Link>
                .
              </Item>
              <Item term="AI-geletterdheid:">
                wie in je team met AI-tools werkt, moet voldoende begrijpen wat die tools wel en niet
                kunnen. Dat geldt al sinds 2 februari 2025.
              </Item>
              <Item term="Workflows die namens je shop handelen?">
                Leg vast wat ze mogen, waar een mens goedkeurt en wat er wordt gelogd. Dat is geen
                wettelijke checklist maar goede praktijk. Zie{" "}
                <Link href="/governance" className="text-[#2b4a9c] underline underline-offset-2">
                  Governance
                </Link>
                .
              </Item>
              <Item term="Persoonsgegevens in prompts of workflows?">
                Controleer welke gegevens naar welke AI-dienst gaan, en of daar een
                verwerkersovereenkomst voor is (AVG).
              </Item>
              <Item term="Gebruik je AI voor werving of kredietbeslissingen?">
                Dan val je mogelijk onder hoog risico. Schakel dan een jurist in.
              </Item>
            </ul>
          </Block>

          <Block title="Toezicht">
            <p>
              Elke lidstaat richt nationaal toezicht in, en de Europese Commissie heeft met het AI
              Office een eigen rol, vooral voor GPAI-modellen. MAISON BLNDR doet geen uitspraken
              over de invulling van het toezicht in Nederland; die kan nog veranderen. Raadpleeg
              daarvoor de actuele informatie van de Rijksoverheid.
            </p>
            <p>
              De AI Act kent sancties bij overtreding. De hoogte en toepassing hangen af van de
              soort overtreding en van het bedrijf. Een juridisch adviseur kan dat voor jouw
              situatie beoordelen.
            </p>
          </Block>

          <Block title="Bronnen">
            <ul className="flex flex-col gap-2">
              <Item term="">
                <a
                  href="https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1689"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2b4a9c] underline underline-offset-2"
                >
                  EUR-Lex: Verordening (EU) 2024/1689 (AI Act)
                </a>
              </Item>
              <Item term="">
                <a
                  href="https://eur-lex.europa.eu/eli/reg/2026/1744/oj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2b4a9c] underline underline-offset-2"
                >
                  EUR-Lex: Verordening (EU) 2026/1744 (AI Omnibus)
                </a>
              </Item>
              <Item term="">
                <a
                  href="https://digital-strategy.ec.europa.eu/nl/policies/regulatory-framework-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2b4a9c] underline underline-offset-2"
                >
                  Europese Commissie: AI-regelgevingskader
                </a>
              </Item>
            </ul>
            <p className="text-sm">
              Deze pagina is informatief en geen juridisch advies. Voor een uitspraak over jouw
              situatie raadpleeg je een juridisch adviseur.
            </p>
          </Block>
        </div>
      </Section>

      <CtaBand
        title="Wil je weten wat dit voor jouw bedrijf betekent?"
        text="In een beheergesprek lopen we door welke AI je inzet en welke afspraken ontbreken. Geen juridisch advies, wel een praktische lijst."
      />
    </PageShell>
  );
}
