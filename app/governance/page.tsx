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
import FAQ, { type FaqItem } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Governance: praktische AI-spelregels voor bedrijven en webshops | MAISON BLNDR",
  description:
    "Welke agent mag wat, waar keurt een mens goed, wat wordt gelogd, waar gaat data heen en wat zegt EU AI Act art. 50. Praktisch, zonder compliance-theater en niet als juridisch advies.",
  alternates: { canonical: "https://maisonblender.com/governance" },
  openGraph: {
    title: "Governance | MAISON BLNDR",
    description:
      "Praktische guardrails voor AI in bedrijfsapplicaties, workflows en webshops: rechten, goedkeuring, logging, dataroutes en transparantie.",
    url: "https://maisonblender.com/governance",
  },
};

const afspraken = [
  {
    titel: "Wie mag wat",
    tekst:
      "Per agent of workflow staat vast of die mag lezen, voorstellen of uitvoeren, en in welk systeem. Een workflow die productteksten schrijft, heeft geen toegang nodig tot orders of klantgegevens.",
  },
  {
    titel: "Waar een mens goedkeurt",
    tekst:
      "Alles wat extern zichtbaar is of geld raakt, gaat langs een mens: prijzen, terugbetalingen, mail naar klanten, publicatie van teksten. Interne, omkeerbare acties kunnen zelfstandig.",
  },
  {
    titel: "Wat er wordt gelogd",
    tekst:
      "Wat de agent zag, wat hij besloot en wie het goedkeurde. Zo kun je achteraf uitleggen waarom iets gebeurde. Hoe lang je logs bewaart, spreek je af: logs kunnen zelf persoonsgegevens bevatten.",
  },
  {
    titel: "Waar data heen gaat (AVG)",
    tekst:
      "Welke gegevens gaan naar welk model of welke dienst, in welke regio wordt verwerkt en is er een verwerkersovereenkomst? Wat niet naar een externe AI-dienst hoeft, gaat er niet heen.",
  },
  {
    titel: "Transparantie (art. 50)",
    tekst:
      "Mensen die met AI praten, moeten dat weten. Sinds 2 augustus 2026 is dat in de EU afdwingbaar. Controleer dat chatbots, voice-assistenten en AI-gegenereerde berichten dat kenbaar maken.",
  },
];

const voorbeeld = [
  {
    workflow: "Productteksten verrijken",
    mag: "Concept schrijven",
    mens: "Ja, vóór publicatie",
  },
  {
    workflow: "Klantmail sorteren",
    mag: "Labelen en een antwoord voorstellen",
    mens: "Ja, verzenden doet een mens",
  },
  {
    workflow: "Voorraadmelding",
    mag: "Een melding sturen naar de eigenaar",
    mens: "Nee, het is alleen een melding",
  },
  {
    workflow: "Aanvragen sorteren (planning)",
    mag: "Labelen en een planningsvoorstel doen",
    mens: "Ja, bevestigen aan de klant doet een mens",
  },
  {
    workflow: "Prijzen wijzigen",
    mag: "Niets, alleen advies in een rapport",
    mens: "Altijd een mens",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Is dit juridisch advies of compliance-werk?",
    answer:
      "Nee. MAISON BLNDR helpt met praktische afspraken en controle: rechten, goedkeuring, logging, dataroutes en transparantie. Voor een juridische beoordeling van jouw situatie schakel je een jurist in.",
  },
  {
    question: "Heb ik dit nodig als ik maar één workflow draai?",
    answer:
      "Een kleine versie wel: wat mag hij, wie keurt goed, waar gaat data heen. Dat past op één A4 en dat kost weinig. Het uitgebreide kader in het pakket Beheer & Governance is vooral bedoeld voor wie meerdere workflows of agents met klantdata of bestellingen laat werken.",
  },
  {
    question: "Welke AI Act-regels gelden nu voor mijn webshop?",
    answer:
      "Dat hangt af van wat je inzet. Voor chatbots en andere AI die met klanten communiceert geldt sinds 2 augustus 2026 de transparantieplicht uit artikel 50. AI-geletterdheid en de verboden praktijken gelden sinds 2 februari 2025. De overige data staan op de kennispagina over de EU AI Act.",
  },
];

export default function GovernancePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pijler 04 · Governance & Security"
        title="Wat mag een agent doen, en wie keurt het goed?"
        lead="Zodra AI namens je bedrijf of shop werkt, zijn een paar afspraken nodig. Geen beleidsdocument van veertig pagina's, maar vijf vragen die je kunt beantwoorden en laten controleren."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
            Plan een beheergesprek
          </PrimaryLink>
          <SecondaryLink href="/quickscan" onDark>
            Doe de intake
          </SecondaryLink>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Vijf afspraken</Eyebrow>
          <H2 className="max-w-3xl">Praktisch, niet zwaar.</H2>
          <Lead>
            Het doel is dat je kunt uitleggen wat je AI doet en dat een fout niet onopgemerkt
            blijft. Dit is geen juridisch advies en geen compliance-theater.
          </Lead>
        </div>
        <div className="grid gap-px bg-black/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {afspraken.map((a, i) => (
            <article key={a.titel} className="flex flex-col gap-3 bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">0{i + 1}</span>
              <h3 className="font-serif text-lg font-medium text-[#1f1f1f]">{a.titel}</h3>
              <p className="text-sm leading-relaxed text-[#575760]">{a.tekst}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="mb-10 flex flex-col gap-4">
          <Eyebrow>Zo ziet een rechtenmatrix eruit</Eyebrow>
          <H2 className="max-w-3xl">Per workflow één regel.</H2>
          <Lead>Illustratief voorbeeld, geen klantdata.</Lead>
        </div>
        <div className="overflow-x-auto border border-black/[0.08] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <caption className="sr-only">Voorbeeld van een rechtenmatrix voor AI-workflows</caption>
            <thead>
              <tr className="border-b border-black/[0.08] bg-[#f2f3f5]">
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-[#575760]">
                  Workflow
                </th>
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-[#575760]">
                  Mag
                </th>
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest text-[#575760]">
                  Mens keurt goed
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] text-[#575760]">
              {voorbeeld.map((r) => (
                <tr key={r.workflow}>
                  <th scope="row" className="px-5 py-4 text-left font-semibold text-[#1f1f1f]">
                    {r.workflow}
                  </th>
                  <td className="px-5 py-4">{r.mag}</td>
                  <td className="px-5 py-4">{r.mens}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow dark>EU AI Act art. 50</Eyebrow>
            <H2 dark>Zeg dat het AI is.</H2>
            <Lead dark>
              De transparantieregels van artikel 50 zijn sinds 2 augustus 2026 afdwingbaar.
              Praktisch komt het hierop neer: wie met een chatbot of voice-assistent praat, moet
              weten dat het AI is.
            </Lead>
          </div>
          <div className="flex flex-col gap-6">
            <CheckList
              dark
              items={[
                "Een duidelijke melding aan het begin van een AI-gesprek, in gewone taal",
                "Voice- en chatkanalen hebben dezelfde melding",
                "Controle dat dit na een update of nieuwe koppeling nog klopt",
              ]}
            />
            <p className="text-sm leading-relaxed text-white/70">
              Voor de overige data uit de AI Act en de AI Omnibus-verordening, zie de{" "}
              <Link href="/eu-ai-act" className="font-semibold text-[#8ea6e8] underline-offset-4 hover:underline">
                kennispagina over de EU AI Act
              </Link>
              . AVG geldt altijd, ook als de AI Act niet van toepassing is.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Security in het beheer</Eyebrow>
            <H2>Toegang, sleutels en logging.</H2>
          </div>
          <CheckList
            items={[
              "Wie en welke koppeling heeft nog toegang tot je systemen, en is dat nog nodig",
              "API-sleutels en tokens: wie gebruikt ze, wanneer zijn ze vernieuwd",
              "Rechten van agents en workflows vergeleken met wat is afgesproken",
              "Logging bekijken op afwijkend gedrag, zoals ongebruikelijke aantallen of tijdstippen",
              "Wat er gebeurt als een koppeling of dienst uitvalt: wie krijgt een melding",
            ]}
          />
        </div>
      </Section>

      <FAQ items={faqs} id="faq-governance" title="Wat je misschien wilt weten." />

      <CtaBand
        title="Weten welke afspraken bij jouw AI ontbreken?"
        text="Start met de intake of plan een beheergesprek. Je krijgt een praktische lijst, geen juridisch rapport."
      />
    </PageShell>
  );
}
