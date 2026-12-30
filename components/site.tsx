// File: components/site.tsx
// Purpose: Gedeelde bouwstenen voor de MAISON BLNDR-pagina's (shell, secties, koppen, knoppen, CTA-band).
// Alleen server-safe componenten; geen state.

import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const BEHEERGESPREK_HREF = "/strategiegesprek";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}

type Tone = "light" | "white" | "dark";

const toneClass: Record<Tone, string> = {
  light: "bg-[#f2f3f5] text-[#1f1f1f]",
  white: "bg-white text-[#1f1f1f]",
  dark: "bg-[#1f1f1f] text-white",
};

export function Section({
  id,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative px-6 py-20 lg:py-28 ${toneClass[tone]} ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`text-xs font-semibold uppercase tracking-[0.14em] ${
        dark ? "text-[#8ea6e8]" : "text-[#2b4a9c]"
      }`}
    >
      {children}
    </span>
  );
}

export function H1({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h1
      className={`text-balance text-[36px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[58px] ${
        dark ? "text-white" : "text-[#1f1f1f]"
      } ${className}`}
    >
      {children}
    </h1>
  );
}

export function H2({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.015em] sm:text-[36px] ${
        dark ? "text-white" : "text-[#1f1f1f]"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({
  children,
  dark = false,
  className = "",
  id,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <p
      id={id}
      className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
        dark ? "text-white/70" : "text-[#575760]"
      } ${className}`}
    >
      {children}
    </p>
  );
}

const buttonBase =
  "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4a9c] focus-visible:ring-offset-2";

export function PrimaryLink({
  href,
  children,
  onDark = false,
}: {
  href: string;
  children: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${buttonBase} ${
        onDark
          ? "bg-[#8ea6e8] text-[#1f1f1f] hover:bg-[#b3c3f1] focus-visible:ring-offset-[#1f1f1f]"
          : "bg-[#1f1f1f] text-white hover:bg-[#3a3a42]"
      }`}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  onDark = false,
}: {
  href: string;
  children: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${buttonBase} border ${
        onDark
          ? "border-white/25 text-white hover:border-white/50 focus-visible:ring-offset-[#1f1f1f]"
          : "border-black/15 bg-white text-[#1f1f1f] hover:border-black/30"
      }`}
    >
      {children}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#1f1f1f] px-6 pb-20 pt-36 text-white lg:pb-28 lg:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <H1 dark className="max-w-4xl">
          {title}
        </H1>
        <Lead dark>{lead}</Lead>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Eerst praten over hoe je systemen nu beheerd worden.",
  text = "Een beheergesprek duurt 30 minuten, je praat direct met degene die bouwt en beheert en je zit nergens aan vast. Past beheer niet bij jouw situatie, dan hoor je dat ook.",
  cta = "Plan een beheergesprek",
}: {
  title?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="bg-[#1f1f1f] px-6 py-20 text-white lg:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <H2 dark>{title}</H2>
          <Lead dark>{text}</Lead>
        </div>
        <PrimaryLink href={BEHEERGESPREK_HREF} onDark>
          {cta} →
        </PrimaryLink>
      </div>
    </section>
  );
}

export function CheckList({
  items,
  dark = false,
}: {
  items: string[];
  dark?: boolean;
}) {
  return (
    <ul className={`flex flex-col gap-3 text-sm leading-relaxed ${dark ? "text-white/75" : "text-[#575760]"}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <svg
            className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-[#8ea6e8]" : "text-[#2b4a9c]"}`}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
