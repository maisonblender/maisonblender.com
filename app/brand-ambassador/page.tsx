import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AmbassadorWidget from "@/components/BrandAmbassador/AmbassadorWidget";
import HidePresence from "@/components/PersistentPresence/HidePresence";
import { Eyebrow, H1, H2, Lead, PrimaryLink, SecondaryLink, BEHEERGESPREK_HREF } from "@/components/site";

export const metadata: Metadata = {
  title: "Brand Presence: live demo van een AI-gesprekspartner | MAISON BLNDR",
  description:
    "Een werkende demo van een AI-gesprekspartner op een website, met stem. Hij zegt direct dat hij AI is. Een bewijs van wat MAISON BLNDR kan bouwen, niet het hoofdproduct.",
  alternates: { canonical: "https://maisonblender.com/brand-ambassador" },
  openGraph: {
    title: "Brand Presence (demo) | MAISON BLNDR",
    description:
      "Probeer een AI-gesprekspartner met stem. Duidelijk herkenbaar als AI, zoals de EU AI Act (art. 50) vraagt.",
    url: "https://maisonblender.com/brand-ambassador",
    images: [
      {
        url: "https://maisonblender.com/images/brand-ambassador-encounter.png",
        width: 1024,
        height: 576,
        alt: "MAISON BLNDR Brand Presence demo op een website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Presence (demo) | MAISON BLNDR",
    description: "Een AI-gesprekspartner met stem, duidelijk herkenbaar als AI.",
    images: ["https://maisonblender.com/images/brand-ambassador-encounter.png"],
  },
};

const wat = [
  {
    nummer: "01",
    titel: "Herkenbaar als AI",
    tekst:
      "Het gesprek begint met de melding dat je met een AI praat, en die melding blijft zichtbaar. Zo hoort het volgens artikel 50 van de EU AI Act.",
  },
  {
    nummer: "02",
    titel: "Vier zichtbare toestanden",
    tekst:
      "Een abstracte vorm laat zien wanneer de AI klaar is, luistert, nadenkt of antwoordt. Geen avatar die voor een mens kan doorgaan.",
  },
  {
    nummer: "03",
    titel: "Stem in de browser",
    tekst:
      "Je kunt typen of praten. Antwoorden kunnen worden voorgelezen. Je kiest zelf of je dat wilt.",
  },
  {
    nummer: "04",
    titel: "Merk live aanpassen",
    tekst:
      "Vul een bedrijfsnaam in en kijk hoe de toon en uitstraling meebewegen. Handig om te voelen hoe het voor jouw merk zou werken.",
  },
];

export default function BrandAmbassadorPage() {
  return (
    <>
      <HidePresence />
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1 pt-20 outline-none">
        <section className="relative overflow-hidden bg-[#1f1f1f] px-6 pb-14 pt-20 text-white lg:pb-20 lg:pt-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
            style={{
              width: "900px",
              height: "700px",
              background: "radial-gradient(closest-side, rgba(124,58,237,0.16), transparent 70%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
            <Eyebrow dark>Proof of capability · Brand Presence</Eyebrow>
            <H1 dark>Een AI-gesprekspartner die zegt dat hij AI is.</H1>
            <Lead dark className="mx-auto">
              Dit is een werkende demo van wat MAISON BLNDR bouwt, naast het beheer van webshops.
              Het is niet het hoofdproduct. Het laat zien hoe een AI-aanwezigheid op een website
              eruit kan zien, met stem, zonder te doen alsof het een mens is.
            </Lead>

            <div
              role="note"
              className="mx-auto mt-2 max-w-2xl border border-[#8ea6e8]/40 bg-[#8ea6e8]/10 px-5 py-4 text-left text-sm leading-relaxed text-white/85"
            >
              <strong className="font-semibold text-white">Je praat met een AI.</strong> De Ambassador
              is een AI-model, geen mens. Antwoorden kunnen fouten bevatten. Voor afspraken en
              prijzen praat je met MAISON BLNDR via een{" "}
              <a href={BEHEERGESPREK_HREF} className="font-semibold text-[#8ea6e8] underline underline-offset-4">
                beheergesprek
              </a>
              .
            </div>

            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#demo"
                className="inline-flex items-center justify-center rounded-full bg-[#8ea6e8] px-8 py-4 text-sm font-semibold text-[#1f1f1f] transition-all hover:bg-[#b3c3f1] hover:shadow-lg"
              >
                Bekijk de live demo →
              </a>
              <a
                href="/beheer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
              >
                Terug naar beheer
              </a>
            </div>
          </div>
        </section>

        <section id="demo" className="bg-[#0b0b0d] px-4 pb-20 pt-12 sm:px-6 lg:pt-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col gap-3 text-center">
              <span className="text-xs uppercase tracking-widest text-white/50">Live demo</span>
              <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-white sm:text-[32px]">
                Probeer het zelf.
              </h2>
              <p className="mx-auto max-w-xl text-sm text-white/60">
                Vraag iets over MAISON BLNDR, beheer of aanpak. De Ambassador is een AI en zegt dat
                ook zo.
              </p>
            </div>
            <AmbassadorWidget />
          </div>
        </section>

        <section className="bg-white px-6 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col gap-4">
              <Eyebrow>Wat je in de demo ziet</Eyebrow>
              <H2 className="max-w-3xl">Vier keuzes, bewust gemaakt.</H2>
            </div>
            <div className="grid gap-px bg-black/[0.08] md:grid-cols-2">
              {wat.map((d) => (
                <article key={d.nummer} className="flex flex-col gap-3 bg-white p-8">
                  <span className="font-mono text-xs text-[#575760]">{d.nummer}</span>
                  <h3 className="font-serif text-lg font-medium text-[#1f1f1f]">{d.titel}</h3>
                  <p className="text-sm leading-relaxed text-[#575760]">{d.tekst}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f2f3f5] px-6 py-20 lg:py-24">
          <div className="mx-auto flex max-w-3xl flex-col items-start gap-5">
            <Eyebrow>Past dit bij jouw bedrijf?</Eyebrow>
            <H2>Eerst het beheer, daarna eventueel dit.</H2>
            <Lead>
              Een AI-gesprekspartner op je eigen site is een optie voor later, als je platform en
              je data op orde zijn. Het hoort dan bij het onderdeel AI-workflows, met
              dezelfde afspraken over rechten, goedkeuring en transparantie. Wat het kost en of
              het zinvol is, hangt af van je situatie. Dat bespreek je met MAISON BLNDR.
            </Lead>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <PrimaryLink href={BEHEERGESPREK_HREF}>Plan een beheergesprek</PrimaryLink>
              <SecondaryLink href="/governance">Lees over governance</SecondaryLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
