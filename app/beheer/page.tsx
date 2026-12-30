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
import { pillars, tiers, systemCategories, PRIJS_TEKST_STANDAARD } from "@/lib/beheer";

export const metadata: Metadata = {
  title: "Beheer: wat er elke maand gebeurt | MAISON BLNDR",
  description:
    "Vier pijlers, drie pakketten, vast maandbedrag. Platform & applicaties, agentic readiness, AI-workflows en governance & security: wat MAISON BLNDR elke maand beheert aan je webshop, dashboard, portaal of bedrijfsapplicatie, en wat niet.",
  alternates: { canonical: "https://maisonblender.com/beheer" },
  openGraph: {
    title: "Beheer | MAISON BLNDR",
    description:
      "Wat er elke maand gebeurt aan je webshop, dashboard, portaal of bedrijfsapplicatie, en wat er expliciet niet bij zit. Drie pakketten met een vast maandbedrag.",
    url: "https://maisonblender.com/beheer",
  },
};

export default function BeheerPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI & Commerce Beheer"
        title="Wat er elke maand gebeurt, en wat niet."
        lead="Voor webshops, dashboards, portalen en AI-bedrijfsapplicaties volgt beheer dezelfde vaste routine rond vier pijlers. Je ziet precies wat er in een pakket zit en wat er bewust niet in zit."
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
            Plan een beheergesprek
          </PrimaryLink>
          <SecondaryLink href="#pakketten" onDark>
            Naar de pakketten
          </SecondaryLink>
        </div>
      </PageHero>

      <Section id="systemen" tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Wat wij beheren</Eyebrow>
          <H2 className="max-w-3xl">Drie soorten systemen, één routine.</H2>
          <Lead>
            Beheer geldt voor systemen die MAISON BLNDR bouwt, en voor bestaande systemen die we
            na een grondige doorlichting overnemen.
          </Lead>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {systemCategories.map((c) => (
            <article key={c.slug} className="flex flex-col gap-3 border border-black/[0.08] bg-white p-8">
              <span className="font-mono text-xs text-[#575760]">{c.nummer}</span>
              <h3 className="font-serif text-xl font-medium leading-snug text-[#1f1f1f]">{c.titel}</h3>
              <p className="text-sm leading-relaxed text-[#575760]">{c.korte}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pijlers" tone="white">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Vier pijlers</Eyebrow>
          <H2 className="max-w-3xl">Wat MAISON BLNDR elke maand doet.</H2>
          <Lead>
            Alles is bedoeld om je systemen stabiel, bruikbaar voor AI en onder controle te
            houden. Aan het eind van de maand krijg je een kort overzicht van wat is gecontroleerd,
            gerepareerd en voorgesteld. Welke pijlers in welk pakket zitten, staat verderop.
          </Lead>
        </div>

        <div className="flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {pillars.map((p) => (
            <article key={p.slug} id={p.slug} className="grid gap-6 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs text-[#575760]">{p.nummer}</span>
                <h3 className="font-serif text-2xl font-medium text-[#1f1f1f]">{p.titel}</h3>
                <p className="leading-relaxed text-[#575760]">{p.korte}</p>
                {p.href && (
                  <a
                    href={p.href}
                    className="text-sm font-semibold text-[#2b4a9c] underline-offset-4 hover:underline"
                  >
                    Meer over {p.titel} →
                  </a>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1f1f]">
                  Elke maand
                </p>
                <CheckList items={p.maandelijks} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pakketten" tone="light">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>Drie pakketten</Eyebrow>
          <H2 className="max-w-3xl">Vast maandbedrag, duidelijke grenzen.</H2>
          <Lead>
            Het bedrag hangt af van omvang: het aantal systemen of shops, schermen of producten, koppelingen en workflows.
            Daarom staan hier geen standaardprijzen. Na het beheergesprek krijg je een voorstel
            met een vast bedrag per maand.
          </Lead>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <article
              key={t.slug}
              id={t.slug}
              className={`flex flex-col gap-6 border p-8 ${
                i === 1 ? "border-[#2b4a9c] bg-white shadow-[0_12px_36px_-12px_rgba(43,74,156,0.25)]" : "border-black/[0.08] bg-white"
              }`}
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl font-medium text-[#1f1f1f]">{t.naam}</h3>
                <p className="text-sm leading-relaxed text-[#575760]">{t.samenvatting}</p>
              </div>

              <div className="border-y border-black/[0.08] py-4">
                <p className="text-xs uppercase tracking-widest text-[#575760]">Investering</p>
                <p className="mt-1 text-base font-semibold text-[#1f1f1f]">
                  {t.maandbedrag ?? PRIJS_TEKST_STANDAARD}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1f1f]">Inbegrepen</p>
                <CheckList items={t.inbegrepen} />
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1f1f]">
                  Niet inbegrepen
                </p>
                <ul className="flex flex-col gap-2 text-sm leading-relaxed text-[#575760]">
                  {t.nietInbegrepen.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-[#575760]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-auto text-sm leading-relaxed text-[#575760]">
                <span className="font-semibold text-[#1f1f1f]">Past bij: </span>
                {t.geschiktVoor}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="afspraken" tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>Spelregels</Eyebrow>
            <H2>Hoe het beheer werkt.</H2>
          </div>
          <dl className="flex flex-col gap-6">
            {[
              [
                "Scope vooraf",
                "Per pakket staat op papier wat er wel en niet in zit, inclusief aantallen voor workflows en een urenbudget voor kleine aanpassingen. Werk daarbuiten krijgt een aparte offerte voordat het start.",
              ],
              [
                "Eén aanspreekpunt",
                "Je hebt één vast aanspreekpunt bij MAISON BLNDR. Wij voeren het werk zelf uit. Afspraken over bereikbaarheid en afwezigheid worden voor de start vastgelegd.",
              ],
              [
                "Maandelijks overzicht",
                "Een kort verslag met wat is gecontroleerd, wat is gerepareerd, wat openstaat en wat wij voorstellen. Geen dashboard met cijfers om de cijfers.",
              ],
              [
                "Opzeggen",
                "Hoe lang een contract loopt en hoe je opzegt, staat in het voorstel. Dat bespreken we in het beheergesprek zodat het geen verrassing is.",
              ],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 border-l-2 border-[#2b4a9c] pl-5">
                <dt className="font-semibold text-[#1f1f1f]">{k}</dt>
                <dd className="text-sm leading-relaxed text-[#575760]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
