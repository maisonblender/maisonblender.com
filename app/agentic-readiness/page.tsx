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
  title: "Agentic Readiness: kan een AI-agent je webshop lezen en afrekenen? | MAISON BLNDR",
  description:
    "Shopify levert UCP zelf mee voor veel merchants. Het echte werk is catalogkwaliteit, checkout- en feed-integriteit en maandelijkse controle. Praktisch uitgelegd door MAISON BLNDR.",
  alternates: { canonical: "https://maisonblender.com/agentic-readiness" },
  openGraph: {
    title: "Agentic Readiness | MAISON BLNDR",
    description:
      "Wat een AI-agent in je shop kan lezen en afrekenen, en hoe je dat maandelijks controleert.",
    url: "https://maisonblender.com/agentic-readiness",
  },
};

const stappen = [
  {
    titel: "Vinden",
    tekst:
      "Een agent moet je shop kunnen vinden en weten wat die ondersteunt. Voor Shopify-merchants gaat dat via de eigen UCP- en Shop MCP-voorzieningen van Shopify, bij andere platforms via feeds en gestructureerde data op je pagina's.",
    stukgaat: "Functie staat uit of is niet beschikbaar voor jouw plan of regio. Feed is verouderd.",
  },
  {
    titel: "Lezen",
    tekst:
      "De agent leest titel, omschrijving, attributen, varianten, prijs, voorraad, levertijd en retourvoorwaarden. Wat er niet staat, kan hij niet vergelijken.",
    stukgaat: "Maat en kleur zitten in de titel in plaats van in varianten. Merk, GTIN of materiaal ontbreekt.",
  },
  {
    titel: "Afrekenen",
    tekst:
      "De agent bouwt een winkelwagen en rekent af, of draagt de klant over aan je eigen checkout. Verzendmethoden, belasting en kortingen moeten daarbij kloppen.",
    stukgaat: "Een app-update breekt een verzendregel. Een kortingscode geeft in de checkout een ander bedrag dan in de feed.",
  },
  {
    titel: "Opvolgen",
    tekst:
      "Na de bestelling volgen status, retour en klantcontact. Een agent die namens een klant koopt, verwacht dezelfde duidelijkheid als een mens.",
    stukgaat: "Bevestigingsmails en orderstatus ontbreken of zijn alleen in een eigen portaal te zien.",
  },
];

const catalogProblemen = [
  "Titels vol marketingtaal in plaats van wat het product is",
  "Varianten zonder echte attributen: maat, kleur en materiaal staan in de titel",
  "Ontbrekende merknaam, GTIN of artikelnummer",
  "Prijs of voorraad in de feed die afwijkt van wat de productpagina toont",
  "Verzend- en retourinformatie die alleen in een los tekstblok staat",
  "Afbeeldingen zonder alternatieve tekst, en structured data die niet overeenkomt met de pagina",
];

const maandelijks = [
  "Een steekproef van producten nalopen op volledigheid en consistentie tussen feed, pagina en checkout",
  "Een testbestelling doen en kijken of bedragen, verzending en belasting kloppen",
  "Controleren of je shop vindbaar is via de UCP- en Shop MCP-voorzieningen die voor jou gelden",
  "Wijzigingen sinds vorige maand zoeken: nieuwe apps, thema-updates, prijsacties",
  "Een korte lijst met gevonden problemen, gesorteerd op wat het meeste kost",
];

const faqs: FaqItem[] = [
  {
    question: "Kan MAISON BLNDR garanderen dat AI-agents mijn producten kiezen?",
    answer:
      "Nee, en niemand kan dat. Welke agent wat kiest, bepalen de aanbieders van die agents. Wat je kunt doen is zorgen dat je producten volledig en consistent leesbaar zijn en dat afrekenen werkt, zodat je niet afvalt door slechte data.",
  },
  {
    question: "Moet ik zelf iets installeren voor UCP?",
    answer:
      "Bij Shopify levert het platform voor veel merchants zelf de ondersteuning. Wat voor jouw shop geldt, hangt af van plan, regio en instellingen en verandert snel. MAISON BLNDR controleert dat in je admin en meldt wat jij nog moet aanpassen. Draait je shop op iets anders, dan kijken we wat er via feeds en structured data mogelijk is.",
  },
  {
    question: "Is dit hetzelfde als SEO?",
    answer:
      "Er is overlap: gestructureerde data en nette productinformatie helpen beide. Maar SEO gaat over zoekmachines en rankings. Agentic readiness gaat erom of een agent de gegevens kan gebruiken om te vergelijken en af te rekenen.",
  },
];

export default function AgenticReadinessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pijler 02 · Agentic Readiness voor webshops"
        title="Kan een AI-agent je webshop lezen en iets kopen?"
        lead="Steeds vaker begint een aankoop bij een agent die namens een klant zoekt, vergelijkt en bestelt. Of jouw shop daar bruikbaar voor is, hangt minder af van een knop in Shopify dan van de kwaliteit van je catalogus en je checkout."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
            Plan een beheergesprek
          </PrimaryLink>
          <SecondaryLink href="/beheer#agentic-readiness" onDark>
            Wat er maandelijks gecontroleerd wordt
          </SecondaryLink>
        </div>
      </PageHero>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Eerlijk uitgangspunt</Eyebrow>
            <H2>De standaard komt van Shopify. Het werk zit erachter.</H2>
          </div>
          <div className="flex flex-col gap-4 leading-relaxed text-[#575760]">
            <p>
              Shopify levert de ondersteuning voor UCP (Universal Commerce Protocol) en Shop MCP
              voor veel merchants zelf. Daar hoef je MAISON BLNDR niet voor in te huren, en wie dat
              beweert, verkoopt je iets wat al in het platform zit.
            </p>
            <p>
              Wat Shopify niet voor je doet: je productdata op orde brengen, controleren of
              checkout en feeds blijven kloppen na elke app-update, en bijhouden wat er verandert.
              Dat is het werk van MAISON BLNDR: <strong className="text-[#1f1f1f]">catalogkwaliteit, checkout- en feed-integriteit en maandelijkse monitoring.</strong>
            </p>
            <p className="text-sm">
              Beschikbaarheid van functies verschilt per plan en regio en verandert snel. Controleer
              altijd wat voor jouw shop actief is. Dat doet MAISON BLNDR in het beheer voor je.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat een agent feitelijk doet</Eyebrow>
          <H2 className="max-w-3xl">Vier stappen, vier plekken waar het stukgaat.</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {stappen.map((s, i) => (
            <article key={s.titel} className="flex flex-col gap-4 border border-black/[0.06] bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">0{i + 1}</span>
              <h3 className="font-serif text-xl font-medium text-[#1f1f1f]">{s.titel}</h3>
              <p className="text-sm leading-relaxed text-[#575760]">{s.tekst}</p>
              <p className="mt-auto border-t border-black/[0.08] pt-4 text-sm leading-relaxed text-[#575760]">
                <span className="font-semibold text-[#1f1f1f]">Wat vaak stukgaat: </span>
                {s.stukgaat}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Catalogus en productdata</Eyebrow>
            <H2>Een agent vergelijkt wat er staat, niet wat je bedoelt.</H2>
            <Lead>
              Voor een klant is een vage titel hinderlijk. Voor een agent is het een reden om je
              product over te slaan. Dit zijn de problemen die het vaakst voorkomen.
            </Lead>
          </div>
          <CheckList items={catalogProblemen} />
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow dark>Maandelijkse monitoring</Eyebrow>
            <H2 dark>Wat MAISON BLNDR elke maand controleert.</H2>
            <Lead dark>
              Productdata en checkout veranderen door prijsacties, nieuwe apps en thema-updates.
              Een eenmalige check is binnen een paar maanden verouderd. Daarom is dit een
              maandelijkse routine in het Beheer-pakket.
            </Lead>
          </div>
          <CheckList dark items={maandelijks} />
        </div>
      </Section>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Toegankelijkheid is shopkwaliteit</Eyebrow>
            <H2>Wat een screenreader niet leest, leest een agent vaak ook niet.</H2>
          </div>
          <div className="flex flex-col gap-4 leading-relaxed text-[#575760]">
            <p>
              Alternatieve teksten, koppen in de juiste volgorde en formulieren met labels maken je
              shop bruikbaar voor mensen met een beperking. Ze maken hem ook beter leesbaar voor
              software. Daarom zit een toegankelijkheidscontrole in het beheer.
            </p>
            <p>
              Probeer zelf de scanner met 13 regels uit WCAG 2.1 AA op een pagina van je shop.
            </p>
            <div>
              <Link
                href="/toegankelijkheidsaudit"
                className="text-sm font-semibold text-[#2b4a9c] underline-offset-4 hover:underline"
              >
                Naar de toegankelijkheidsaudit →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <FAQ items={faqs} id="faq-agentic" title="Wat je misschien wilt weten." />

      <CtaBand
        title="Weten of een agent jouw shop kan lezen?"
        text="In een beheergesprek lopen we samen met je door catalogus en checkout. Past dit niet bij jouw shop, dan hoor je dat ook."
      />
    </PageShell>
  );
}
