import type { Metadata } from "next";
import Link from "next/link";
import {
  PageShell,
  Section,
  Eyebrow,
  H1,
  H2,
  Lead,
  PrimaryLink,
  SecondaryLink,
  CheckList,
  BEHEERGESPREK_HREF,
} from "@/components/site";
import FAQ, { type FaqItem } from "@/components/FAQ";
import Contact from "@/components/Contact";
import { pillars } from "@/lib/beheer";

export const metadata: Metadata = {
  title: "MAISON BLNDR · AI & Commerce Beheer voor webshops en MKB",
  description:
    "Beheer van webshops en MKB-platforms voor een vast bedrag per maand: platform, agentic readiness, AI-workflows, security en governance. Je praat met Karl. Hij bouwt en beheert ook.",
  alternates: { canonical: "https://maisonblender.com" },
  openGraph: {
    title: "MAISON BLNDR · AI & Commerce Beheer",
    description:
      "Vast maandbedrag voor het beheer van je webshop of platform, inclusief agentic readiness, AI-workflows en praktische governance.",
    url: "https://maisonblender.com",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Wat is AI & Commerce Beheer?",
    answer:
      "MAISON BLNDR beheert je webshop of platform elke maand: updates en security, controle of AI-agents je producten kunnen lezen en afrekenen, beheer van AI-workflows en praktische afspraken over wat die workflows en agents mogen. Voor een vast bedrag per maand, door één persoon.",
  },
  {
    question: "Wat kost het?",
    answer:
      "Een vast maandbedrag op basis van omvang: het aantal webshops, producten, koppelingen en workflows. Na een beheergesprek van 30 minuten krijg je een voorstel met een duidelijke scope en wat er niet in zit. Geen uurtjes-factuur achteraf. Op deze site staan bewust geen bedragen, want zonder je situatie te kennen zou dat gokken zijn.",
  },
  {
    question: "Met wie werk ik samen?",
    answer:
      "Met Karl. MAISON BLNDR is een eenmanszaak. Wie met je belt, bouwt en beheert ook. Dat betekent korte lijnen en geen overdracht tussen verkoper en developer. De keerzijde is bereikbaarheid bij afwezigheid: hoe we dat regelen bespreken we in het beheergesprek en leggen we vast voordat je iets tekent.",
  },
  {
    question: "Op welke platforms werkt MAISON BLNDR?",
    answer:
      "Shopify, WordPress met WooCommerce en eigen platforms (bijvoorbeeld in Next.js). Draait je shop op iets anders, vraag het dan gewoon. Als het niet past, hoor je dat meteen.",
  },
  {
    question: "Moet ik AI-agents of workflows inzetten om te beginnen?",
    answer:
      "Nee. Beheer van je platform is ook zonder AI zinvol, en het Basis-pakket draait zonder workflows. AI-workflows komen pas in beeld als er werk is dat zich daarvoor leent, en dan klein, begrensd en met een mens die goedkeurt.",
  },
  {
    question: "Heeft Shopify UCP niet al standaard aan staan?",
    answer:
      "Voor veel Shopify-merchants levert Shopify de UCP-ondersteuning zelf mee. Dat is de makkelijke helft. Het werk zit in wat erachter ligt: of je catalogus en productdata goed genoeg zijn, of checkout en feeds kloppen, en of dat zo blijft na de volgende app-update of prijswijziging. Dat controleert Karl maandelijks.",
  },
  {
    question: "Is governance hetzelfde als juridisch advies?",
    answer:
      "Nee. Het gaat om praktische afspraken: welke agent wat mag, waar een mens moet goedkeuren, wat er wordt gelogd en waar data heen gaat. MAISON BLNDR geeft geen juridisch advies. Voor een juridische uitspraak over jouw situatie schakel je een jurist in.",
  },
  {
    question: "Waar is MAISON BLNDR gevestigd?",
    answer:
      "In Sittard (Burg. Coonenplein 37). Klanten zitten door heel Nederland. Gesprekken kunnen op locatie of online.",
  },
];

const proof = [
  {
    titel: "Toegankelijkheidsaudit",
    tekst:
      "Een werkende scanner met 13 regels uit WCAG 2.1 AA. Voer een URL in en zie wat er stukgaat. Toegankelijkheid is ook shopkwaliteit: wat een screenreader niet leest, leest een AI-agent vaak ook niet.",
    href: "/toegankelijkheidsaudit",
    cta: "Scan een pagina",
  },
  {
    titel: "Brand Presence",
    tekst:
      "Een live demo van een AI-gesprekspartner op een website, met stem. Hij zegt direct dat hij een AI is. Dit is een bewijs van wat Karl kan bouwen, niet het hoofdproduct.",
    href: "/brand-ambassador",
    cta: "Probeer de demo",
  },
  {
    titel: "Beheer & Governance Intake",
    tekst:
      "Een intake van ongeveer tien minuten die in kaart brengt hoe je shop nu beheerd wordt en welke afspraken over AI ontbreken. Gratis, zonder verplichting.",
    href: "/quickscan",
    cta: "Doe de intake",
  },
];

const scope = [
  "Shopify: thema's, apps, Admin- en Storefront-API, Shopify Catalog en UCP",
  "WordPress en WooCommerce: core, plug-ins, thema en hosting",
  "Eigen platforms in Next.js en TypeScript",
  "AI-workflows met n8n en modellen van Anthropic (Claude) en OpenAI via API",
  "Koppelingen: voorraad, boekhouding, verzending, CRM",
];

export default function Home() {
  return (
    <PageShell>
      <section className="relative overflow-hidden px-6 pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: "radial-gradient(circle, #b2b2be 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>AI &amp; Commerce Beheer · Sittard</Eyebrow>
            <H1>Je webshop beheerd. Elke maand, voor een vast bedrag.</H1>
            <Lead id="hero-description">
              MAISON BLNDR houdt webshops en MKB-platforms op Shopify, WordPress en maatwerk
              draaiend: platform, agentic readiness, AI-workflows, security en governance. Je praat
              met Karl. Hij bouwt en beheert ook.
            </Lead>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={BEHEERGESPREK_HREF}>Plan een beheergesprek</PrimaryLink>
              <SecondaryLink href="/beheer">Wat er maandelijks gebeurt</SecondaryLink>
            </div>
            <dl className="mt-4 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-black/[0.08] pt-6 text-sm">
              {[
                ["Aanspreekpunt", "Eén: Karl"],
                ["Tarief", "Vast per maand"],
                ["Platforms", "Shopify, WordPress, maatwerk"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1">
                  <dt className="text-xs uppercase tracking-widest text-[#575760]">{k}</dt>
                  <dd className="font-semibold text-[#1f1f1f]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside
            aria-label="Wat er elke maand gebeurt"
            className="border border-black/[0.08] bg-white p-7 shadow-[0_12px_36px_-12px_rgba(31,31,31,0.15)] sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2b4a9c]">
              Elke maand
            </p>
            <ol className="mt-5 flex flex-col divide-y divide-black/[0.07]">
              {pillars.map((p) => (
                <li key={p.slug} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-xs text-[#575760]">{p.nummer}</span>
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-[#1f1f1f]">{p.titel}</span>
                    <span className="text-sm leading-relaxed text-[#575760]">{p.korte}</span>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <Section id="beheer" tone="white">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat MAISON BLNDR bijhoudt</Eyebrow>
          <H2 className="max-w-3xl">Vier dingen die elke maand worden opgepakt.</H2>
          <Lead>
            Geen losse projecten, maar een vaste routine. Je krijgt een korte lijst van wat is
            gecontroleerd, wat is gerepareerd en wat Karl voorstelt als volgende stap.
          </Lead>
        </div>
        <div className="grid gap-px bg-black/[0.08] sm:grid-cols-2">
          {pillars.map((p) => (
            <article key={p.slug} className="flex flex-col gap-4 bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">{p.nummer}</span>
              <h3 className="text-xl font-semibold tracking-tight text-[#1f1f1f]">{p.titel}</h3>
              <p className="leading-relaxed text-[#575760]">{p.korte}</p>
              {p.href && (
                <Link
                  href={p.href}
                  className="mt-auto text-sm font-semibold text-[#2b4a9c] underline-offset-4 hover:underline"
                >
                  Lees hoe dit werkt →
                </Link>
              )}
            </article>
          ))}
        </div>
        <div className="mt-10">
          <SecondaryLink href="/beheer">Bekijk de maandelijkse inhoud en de drie pakketten</SecondaryLink>
        </div>
      </Section>

      <Section id="karl" tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <Eyebrow dark>Waarom direct met Karl</Eyebrow>
            <H2 dark>Je praat met Karl. Hij bouwt en beheert ook.</H2>
            <Lead dark>
              MAISON BLNDR is een eenmanszaak. Dat is een keuze, geen gebrek. Wie het probleem
              hoort, is degene die het repareert. Geen accountmanager ertussen en geen ticket dat
              langs drie mensen gaat.
            </Lead>
          </div>
          <div className="flex flex-col gap-8">
            <CheckList
              dark
              items={[
                "Eén aanspreekpunt, van het eerste gesprek tot en met het maandelijkse overzicht",
                "Karl kent je shop, je koppelingen en je afspraken, omdat hij ze zelf heeft ingericht",
                "Eerlijk over wat past: soms is de conclusie dat je geen beheer of geen AI nodig hebt",
                "Een duidelijke scope per pakket, met expliciet wat er niet in zit",
              ]}
            />
            <p className="border-l-2 border-[#8ea6e8] pl-4 text-sm leading-relaxed text-white/70">
              De keerzijde van één persoon is bereikbaarheid bij afwezigheid. Daar maken we vooraf
              afspraken over, in plaats van het te laten liggen.
            </p>
            <div>
              <Link
                href="/team"
                className="text-sm font-semibold text-[#8ea6e8] underline-offset-4 hover:underline"
              >
                Meer over Karl →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section id="bewijs" tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat al werkt</Eyebrow>
          <H2 className="max-w-3xl">Geen klantlogo&apos;s. Wel tools die je zelf kunt openen.</H2>
          <Lead>
            Klantcases komen pas op deze site als klanten daar zelf mee instemmen. Tot die tijd
            laat MAISON BLNDR zien wat er staat: werkende tools en het technische bereik waarmee
            Karl beheert.
          </Lead>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {proof.map((p) => (
            <article key={p.titel} className="flex flex-col gap-4 border border-black/[0.06] bg-white p-7">
              <h3 className="text-lg font-semibold tracking-tight text-[#1f1f1f]">{p.titel}</h3>
              <p className="flex-1 text-sm leading-relaxed text-[#575760]">{p.tekst}</p>
              <Link
                href={p.href}
                className="text-sm font-semibold text-[#2b4a9c] underline-offset-4 hover:underline"
              >
                {p.cta} →
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-8 border-t border-black/[0.08] pt-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-[#1f1f1f]">Technisch bereik</h3>
            <p className="text-sm leading-relaxed text-[#575760]">
              Waar Karl in werkt. Welke tool past hangt af van jouw shop, niet van wat deze maand
              populair is.
            </p>
          </div>
          <CheckList items={scope} />
        </div>
      </Section>

      <Section id="past-het" tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Past dit bij jou?</Eyebrow>
            <H2>Niet voor iedereen de juiste keuze.</H2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[#1f1f1f]">Past goed</h3>
              <CheckList
                items={[
                  "Je hebt een webshop of platform dat omzet draait en onderhoud nodig heeft",
                  "Je wilt één persoon die het geheel overziet",
                  "Je wilt weten of AI-agents je assortiment kunnen vinden en kopen",
                ]}
              />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[#1f1f1f]">Past minder goed</h3>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-[#575760]">
                <li>Je zoekt 24/7 support met een team in ploegendienst</li>
                <li>Je wilt eenmalig een website laten bouwen en daarna zelf verder</li>
                <li>Je wilt een AI-strategie op papier zonder iets te bouwen of te beheren</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <FAQ items={faqs} />

      <Contact />
    </PageShell>
  );
}
