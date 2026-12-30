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
import { pillars, systemCategories } from "@/lib/beheer";

export const metadata: Metadata = {
  title: "MAISON BLNDR · Maatwerksystemen, AI-platforms en e-commerce, vast beheerd",
  description:
    "MAISON BLNDR bouwt en beheert operationele dashboards, klantportalen, AI-gedreven bedrijfsapplicaties en e-commerce platforms, met meer dan 15 jaar e-commerce-ervaring. Beheer voor een vast bedrag per maand, met praktische AI-governance.",
  alternates: { canonical: "https://maisonblender.com" },
  openGraph: {
    title: "MAISON BLNDR · Maatwerksystemen, AI-platforms en e-commerce",
    description:
      "Dashboards, portalen, AI-workflows en webshops, gebouwd en vast beheerd voor een maandbedrag. Inclusief agentic-commerce readiness en praktische governance.",
    url: "https://maisonblender.com",
  },
};

const faqs: FaqItem[] = [
  {
    question: "Wat bouwt en beheert MAISON BLNDR?",
    answer:
      "Maatwerk operationele dashboards, klantportalen en boekings- of planningssystemen. AI-gedreven bedrijfsapplicaties, interne tools en workflowplatforms. En e-commerce: webshops, Shopify-omgevingen, koppelingen en agentic-commerce readiness, waar MAISON BLNDR meer dan 15 jaar ervaring mee heeft. Alles wordt maandelijks beheerd voor een vast bedrag.",
  },
  {
    question: "Wat kost het?",
    answer:
      "Beheer is een vast maandbedrag op basis van omvang: het aantal systemen, schermen of producten, koppelingen en workflows. Na een beheergesprek van 30 minuten krijg je een voorstel met een duidelijke scope en wat er niet in zit. Geen uurtjes-factuur achteraf. Op deze site staan bewust geen bedragen, want zonder je situatie te kennen zou dat gokken zijn. Bouwwerk krijgt een eigen offerte.",
  },
  {
    question: "Met wie werk ik samen?",
    answer:
      "Met MAISON BLNDR, met één vast aanspreekpunt. Wie je vraag oppakt, bouwt en beheert ook mee aan je systeem. Geen overdracht tussen verkoper en developer. Afspraken over bereikbaarheid en vervanging bij afwezigheid leggen we vast voordat je iets tekent.",
  },
  {
    question: "Voor welke sectoren werkt MAISON BLNDR?",
    answer:
      "Voor webshops en merken, en voor bedrijven in bouw, techniek en zakelijke dienstverlening die hun operatie in een eigen systeem willen vastleggen. We werken op capaciteit en probleem, niet op branche: past je situatie niet, dan zeggen we dat meteen.",
  },
  {
    question: "Moet ik AI inzetten om te beginnen?",
    answer:
      "Nee. Beheer van je platform of applicatie is ook zonder AI zinvol, en het Basis-pakket draait zonder workflows. AI komt pas in beeld als er werk is dat zich daarvoor leent, en dan klein, begrensd en met een mens die goedkeurt.",
  },
  {
    question: "Heeft Shopify UCP niet al standaard aan staan?",
    answer:
      "Voor veel Shopify-merchants levert Shopify de UCP-ondersteuning zelf mee. Dat is de makkelijke helft. Het werk zit in wat erachter ligt: of je catalogus en productdata goed genoeg zijn, of checkout en feeds kloppen, en of dat zo blijft na de volgende app-update of prijswijziging. Dat controleert MAISON BLNDR maandelijks.",
  },
  {
    question: "Is governance hetzelfde als juridisch advies?",
    answer:
      "Nee. Het gaat om praktische afspraken: welke agent of workflow wat mag, waar een mens moet goedkeuren, wat er wordt gelogd en waar data heen gaat. MAISON BLNDR geeft geen juridisch advies. Voor een juridische uitspraak over jouw situatie schakel je een jurist in.",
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
      "Een werkende scanner met 13 regels uit WCAG 2.1 AA. Voer een URL in en zie wat er stukgaat. Toegankelijkheid is ook kwaliteit van je shop of applicatie: wat een screenreader niet leest, leest een AI-agent vaak ook niet.",
    href: "/toegankelijkheidsaudit",
    cta: "Scan een pagina",
  },
  {
    titel: "Brand Presence",
    tekst:
      "Een live demo van een AI-gesprekspartner op een website, met stem. Die zegt direct dat het een AI is. Dit laat zien wat MAISON BLNDR kan bouwen, het is niet het hoofdproduct.",
    href: "/brand-ambassador",
    cta: "Probeer de demo",
  },
  {
    titel: "Beheer & Governance Intake",
    tekst:
      "Een intake van ongeveer tien minuten die in kaart brengt hoe je systemen nu beheerd worden en welke afspraken over AI ontbreken. Gratis, zonder verplichting.",
    href: "/quickscan",
    cta: "Doe de intake",
  },
];

const scope = [
  "Maatwerk in Next.js en TypeScript, met PostgreSQL en Supabase",
  "Shopify: thema's, apps, Admin- en Storefront-API, Shopify Catalog en UCP",
  "WordPress en WooCommerce: core, plug-ins, thema en hosting",
  "AI-workflows met n8n en modellen van Anthropic (Claude) en OpenAI via API",
  "Koppelingen: voorraad, boekhouding, verzending, planning, CRM",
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
            <Eyebrow>Bedrijfssystemen &amp; e-commerce · Sittard</Eyebrow>
            <H1>Systemen die je bedrijf draaiend houden, vast beheerd per maand.</H1>
            <Lead id="hero-description">
              MAISON BLNDR bouwt en beheert operationele dashboards, klantportalen, AI-gedreven
              bedrijfsapplicaties en e-commerce platforms. Met meer dan 15 jaar e-commerce-ervaring
              en praktische afspraken over wat AI mag doen. Wij bouwen en beheren zelf, voor een
              vast bedrag per maand.
            </Lead>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={BEHEERGESPREK_HREF}>Plan een beheergesprek</PrimaryLink>
              <SecondaryLink href="/systemen">Wat wij bouwen en beheren</SecondaryLink>
            </div>
            <dl className="mt-4 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-black/[0.08] pt-6 text-sm">
              {[
                ["Aanspreekpunt", "Eén vast"],
                ["Tarief", "Vast per maand"],
                ["E-commerce", "15+ jaar ervaring"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1">
                  <dt className="text-xs uppercase tracking-widest text-[#575760]">{k}</dt>
                  <dd className="font-semibold text-[#1f1f1f]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside
            aria-label="Wat MAISON BLNDR bouwt en beheert"
            className="border border-black/[0.08] bg-white p-7 shadow-[0_12px_36px_-12px_rgba(31,31,31,0.15)] sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2b4a9c]">
              Wat wij bouwen en beheren
            </p>
            <ol className="mt-5 flex flex-col divide-y divide-black/[0.07]">
              {systemCategories.map((c) => (
                <li key={c.slug} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-xs text-[#575760]">{c.nummer}</span>
                  <div className="flex flex-col gap-1">
                    <span className="font-serif text-lg font-medium leading-snug text-[#1f1f1f]">{c.titel}</span>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <Section id="systemen" tone="white">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat MAISON BLNDR bouwt</Eyebrow>
          <H2 className="max-w-3xl">Drie soorten systemen, één manier van beheren.</H2>
          <Lead>
            Van een dashboard voor je planning tot een Shopify-omgeving die AI-agents kunnen
            lezen. Wij bouwen het, en we blijven het beheren.
          </Lead>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {systemCategories.map((c) => (
            <article key={c.slug} className="flex flex-col gap-4 border border-black/[0.08] bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">{c.nummer}</span>
              <h3 className="font-serif text-xl font-medium leading-snug text-[#1f1f1f]">{c.titel}</h3>
              <p className="text-sm leading-relaxed text-[#575760]">{c.korte}</p>
              <p className="mt-auto border-t border-black/[0.08] pt-4 text-sm leading-relaxed text-[#575760]">
                <span className="font-semibold text-[#1f1f1f]">Past bij: </span>
                {c.voor}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <SecondaryLink href="/systemen">Bekijk voorbeelden per categorie</SecondaryLink>
        </div>
      </Section>

      <Section id="beheer" tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat MAISON BLNDR bijhoudt</Eyebrow>
          <H2 className="max-w-3xl">Vier dingen die elke maand worden opgepakt.</H2>
          <Lead>
            Geen losse projecten, maar een vaste routine voor elk systeem dat we bouwen of
            overnemen. Je krijgt een korte lijst van wat is gecontroleerd, wat is gerepareerd en
            wat we voorstellen als volgende stap.
          </Lead>
        </div>
        <div className="grid gap-px bg-black/[0.08] sm:grid-cols-2">
          {pillars.map((p) => (
            <article key={p.slug} className="flex flex-col gap-4 bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">{p.nummer}</span>
              <h3 className="font-serif text-xl font-medium text-[#1f1f1f]">{p.titel}</h3>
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

      <Section id="werkwijze" tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <Eyebrow dark>Hoe wij werken</Eyebrow>
            <H2 dark>Wie bouwt, beheert ook.</H2>
            <Lead dark>
              Bij MAISON BLNDR werkt degene die je systeem bouwt ook aan het beheer. Geen
              verkoper die iets belooft en een developer die het daarna moet uitzoeken, en geen
              ticket dat langs drie afdelingen gaat.
            </Lead>
          </div>
          <div className="flex flex-col gap-8">
            <CheckList
              dark
              items={[
                "Eén vast aanspreekpunt, van het eerste gesprek tot en met het maandelijkse overzicht",
                "We kennen je systemen en koppelingen, omdat we ze zelf hebben gebouwd of grondig hebben overgenomen",
                "Eerlijk over wat past: soms is de conclusie dat je geen beheer of geen AI nodig hebt",
                "Een duidelijke scope per pakket, met expliciet wat er niet in zit",
              ]}
            />
            <div>
              <Link
                href="/over"
                className="text-sm font-semibold text-[#8ea6e8] underline-offset-4 hover:underline"
              >
                Meer over MAISON BLNDR →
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
            wij bouwen en beheren.
          </Lead>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {proof.map((p) => (
            <article key={p.titel} className="flex flex-col gap-4 border border-black/[0.06] bg-white p-7">
              <h3 className="font-serif text-xl font-medium text-[#1f1f1f]">{p.titel}</h3>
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
            <h3 className="font-serif text-xl font-medium text-[#1f1f1f]">Technisch bereik</h3>
            <p className="text-sm leading-relaxed text-[#575760]">
              Waar MAISON BLNDR in werkt. Welke tool past hangt af van jouw situatie, niet van wat
              deze maand populair is.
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
                  "Je hebt een webshop of bedrijfssysteem dat dagelijks gebruikt wordt en onderhoud nodig heeft",
                  "Je wilt één partij die bouwt en beheert",
                  "Je wilt AI inzetten met duidelijke afspraken over wat het mag",
                ]}
              />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[#1f1f1f]">Past minder goed</h3>
              <ul className="flex flex-col gap-3 text-sm leading-relaxed text-[#575760]">
                <li>Je wilt eenmalig iets laten bouwen en daarna zelf verder</li>
                <li>Je wilt een AI-strategie op papier zonder iets te bouwen of te beheren</li>
                <li>Je hebt gegarandeerde reactietijden buiten kantooruren nodig: dat bespreken we eerst</li>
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
