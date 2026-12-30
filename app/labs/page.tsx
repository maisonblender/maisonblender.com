import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Limburg AI Labs - AI kennis voor Limburg",
  description:
    "Limburg AI Labs deelt praktische AI-kennis met Limburgse ondernemers. Gratis tools, gidsen en een kennisbank. Een initiatief van MAISON BLNDR.",
  alternates: { canonical: "https://maisonblender.com/labs" },
};

const tools = [
  {
    title: "AI Readiness Check",
    description: "Vijf vragen. Duidelijk beeld van hoe klaar jouw bedrijf is voor AI-automatisering.",
    href: "https://maisonblender.com/quickscan",
    label: "Doe de check →",
  },
  {
    title: "Prompt Starter Kit",
    description: "Vijftien direct inzetbare prompts voor MKB-ondernemers — voor klantenservice, marketing en meer.",
    href: "/labs/prompt-starter-kit",
    label: "Bekijk prompts →",
  },
  {
    title: "AI Tools Vergelijker",
    description: "Welke AI-tool past bij welk probleem? Een overzicht zonder technisch jargon.",
    href: "/labs/tools-vergelijker",
    label: "Vergelijk tools →",
  },
];

const latestPosts = [
  {
    tag: "Gids",
    title: "AVG en AI: wat mag je automatiseren en wat niet?",
    excerpt: "Privacy, dataverwerking en AI: de vragen die MKB-ondernemers het vaakst stellen, helder uitgelegd.",
    href: "/labs/kennisbank/avg-en-ai-automatiseren",
  },
  {
    tag: "Gids",
    title: "ChatGPT vs. Claude vs. Gemini: wat kies je als Limburgse ondernemer?",
    excerpt: "Geen tech-jargon. Gewoon: welke tool doet wat, en voor wie.",
    href: "/labs/kennisbank",
  },
  {
    tag: "Achtergrond",
    title: "Wat kost AI automatisering voor een MKB-bedrijf in 2026?",
    excerpt: "Een rekenvoorbeeld met aannames die je zelf kunt aanpassen.",
    href: "/labs/kennisbank/kosten-ai-automatisering-mkb-2026",
  },
];

export default function LabsHomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1f1f1f] px-6 py-28 text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80 mb-8">
            <span className="h-2 w-2 rounded-full bg-[#8ea6e8]" />
            Gratis AI-kennis voor Limburg
          </div>
          <h1
            className="text-[32px] font-normal leading-[1.15] tracking-tight sm:text-[42px] lg:text-[52px] mb-6"
            style={{ letterSpacing: "-0.95px" }}
          >
            Praktische AI-kennis voor
            <br />
            <span className="font-semibold">Limburgse ondernemers.</span>
          </h1>
          <p className="text-base leading-relaxed text-white/70 sm:text-lg mb-10 max-w-2xl mx-auto">
            Praktische uitleg voor MKB in Limburg: een kennisbank, een maandelijkse nieuwsbrief en
            tools die je meteen kunt gebruiken.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row justify-center">
            <Link
              href="/labs/kennisbank"
              className="inline-block rounded-full bg-[#8ea6e8] px-8 py-4 text-sm font-semibold text-[#1f1f1f] transition-all hover:bg-[#b3c3f1] hover:shadow-lg"
            >
              Naar de kennisbank →
            </Link>
            <Link
              href="/labs/nieuwsbrief"
              className="inline-block rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
            >
              Schrijf je in voor de nieuwsbrief
            </Link>
          </div>
        </div>
      </section>

      {/* Gratis tools */}
      <section className="px-6 py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-[#575760] mb-3">AI Gereedschapskist</p>
            <h2
              className="text-[24px] font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-[29px] lg:text-[26px]"
              style={{ letterSpacing: "-0.95px" }}
            >
              Drie tools om direct
              <br />
              <span className="font-semibold">mee aan de slag.</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <div key={tool.title} className="flex flex-col gap-4 border border-black/[0.06] bg-[#f2f3f5] p-6">
                <h3 className="text-sm font-semibold text-[#1f1f1f]">{tool.title}</h3>
                <p className="text-sm leading-relaxed text-[#575760] flex-1">{tool.description}</p>
                <Link
                  href={tool.href}
                  className="text-sm font-medium text-[#2b4a9c] hover:text-[#1e3578] transition-colors"
                >
                  {tool.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest from kennisbank */}
      <section className="px-6 py-20 lg:py-28 bg-[#f2f3f5]">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#575760] mb-3">Kennisbank</p>
              <h2
                className="text-[24px] font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-[29px] lg:text-[26px]"
                style={{ letterSpacing: "-0.95px" }}
              >
                Laatste
                <br />
                <span className="font-semibold">publicaties.</span>
              </h2>
            </div>
            <Link
              href="/labs/kennisbank"
              className="hidden sm:block text-sm text-[#575760] hover:text-[#1f1f1f] transition-colors"
            >
              Alles bekijken →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="group flex flex-col gap-3 bg-white border border-black/[0.06] p-6 hover:border-[#2b4a9c]/40 transition-colors"
              >
                <span className="text-xs font-medium uppercase tracking-widest text-[#2b4a9c]">{post.tag}</span>
                <h3 className="text-sm font-semibold text-[#1f1f1f] leading-snug group-hover:text-[#2b4a9c] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#575760]">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-6 py-20 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="text-[24px] font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-[29px] lg:text-[26px] mb-4"
            style={{ letterSpacing: "-0.95px" }}
          >
            Eén concrete AI-update per maand.
            <br />
            <span className="font-semibold">Niet meer.</span>
          </h2>
          <p className="text-base leading-relaxed text-[#575760] mb-8 max-w-xl mx-auto">
            Geen toekomstvisioenen. Elke maand: één inzicht, één gratis tool en één praktisch voorbeeld. Afmelden kan altijd.
          </p>
          <Link
            href="/labs/nieuwsbrief"
            className="inline-block rounded-full bg-[#1f1f1f] px-10 py-4 text-sm font-semibold text-white transition-all hover:bg-[#3a3a42] hover:shadow-lg"
          >
            Schrijf je in →
          </Link>
        </div>
      </section>
    </>
  );
}
