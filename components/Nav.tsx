"use client";

import { useState, useEffect, useRef, useId } from "react";
import Link from "next/link";

const topLinks = [
  { href: "/systemen", label: "Systemen" },
  { href: "/beheer", label: "Beheer" },
  { href: "/agentic-readiness", label: "Agentic Readiness" },
  { href: "/governance", label: "Governance" },
  { href: "/over", label: "Over ons" },
];

const toolLinks = [
  { href: "/toegankelijkheidsaudit", label: "Toegankelijkheidsaudit", sub: "WCAG 2.1 AA-scanner" },
  { href: "/quickscan", label: "Beheer & Governance Intake", sub: "Tien minuten, gratis" },
  { href: "/brand-ambassador", label: "Brand Presence (demo)", sub: "AI die zich als AI voorstelt" },
  { href: "/eu-ai-act", label: "EU AI Act", sub: "Kennispagina, bijgewerkt 2026" },
];

const CTA_LABEL = "Beheergesprek";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopToolsOpen, setDesktopToolsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopWrapRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuId = useId();
  const desktopMenuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!desktopToolsOpen) return;
    function onPointerDown(e: MouseEvent) {
      if (desktopWrapRef.current && !desktopWrapRef.current.contains(e.target as Node)) {
        setDesktopToolsOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [desktopToolsOpen]);

  useEffect(() => {
    if (!mobileOpen && !desktopToolsOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDesktopToolsOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, desktopToolsOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const first = mobileMenuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
  }, [mobileOpen]);

  const linkFocus =
    "transition-colors hover:text-[#1f1f1f] focus-visible:underline focus-visible:underline-offset-4 focus-visible:outline-none";

  return (
    <header
      className={`fixed left-0 right-0 z-50 px-4 transition-all duration-300 sm:px-6 ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          className={`liquid-glass-light flex items-center justify-between rounded-full pl-5 pr-2 transition-all duration-300 sm:pl-6 ${
            scrolled ? "liquid-glass-light--scrolled py-1.5" : "py-2"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="MAISON BLNDR — home">
            {/* eslint-disable-next-line @next/next/no-img-element -- statisch SVG-logo */}
            <img
              src="/maison-blender-logo-black.svg"
              alt="MAISON BLNDR"
              className={`w-auto transition-all duration-300 ${scrolled ? "h-4" : "h-5"}`}
            />
          </Link>

          <nav
            aria-label="Hoofdmenu"
            className="hidden items-center gap-6 text-sm font-medium text-[#575760] xl:flex"
          >
            {topLinks.slice(0, 4).map((l) => (
              <Link key={l.href} href={l.href} className={linkFocus}>
                {l.label}
              </Link>
            ))}

            <div className="relative" ref={desktopWrapRef}>
              <button
                type="button"
                className={`flex items-center gap-1 ${linkFocus}`}
                aria-expanded={desktopToolsOpen}
                aria-controls={desktopMenuId}
                aria-haspopup="true"
                onClick={() => setDesktopToolsOpen((v) => !v)}
              >
                Tools
                <svg
                  className={`h-3 w-3 opacity-50 transition-transform duration-200 ${
                    desktopToolsOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {desktopToolsOpen && (
                <div
                  id={desktopMenuId}
                  className="absolute left-1/2 top-full z-[60] w-72 -translate-x-1/2 pt-3"
                >
                  <div className="rounded-2xl border border-black/[0.08] bg-white py-2 shadow-[0_12px_36px_-8px_rgba(31,31,31,0.18),0_1px_2px_rgba(31,31,31,0.05)]">
                    {toolLinks.map((t) => (
                      <Link
                        key={t.href}
                        href={t.href}
                        className={`block px-4 py-2.5 transition-colors hover:bg-[#f2f3f5] ${linkFocus}`}
                        onClick={() => setDesktopToolsOpen(false)}
                      >
                        <span className="block text-sm font-medium text-[#1f1f1f]">{t.label}</span>
                        <span className="block text-xs text-[#575760]">{t.sub}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {topLinks.slice(4).map((l) => (
              <Link key={l.href} href={l.href} className={linkFocus}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/strategiegesprek"
              className={`hidden rounded-full bg-[#1f1f1f] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#3a3a42] xl:inline-block ${linkFocus}`}
            >
              {CTA_LABEL}
            </Link>

            <button
              type="button"
              className="flex min-h-10 min-w-10 flex-col items-center justify-center gap-1.5 rounded-full p-2 xl:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"}
            >
              <span className={`block h-0.5 w-5 bg-[#1f1f1f] transition-transform duration-200 ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-[#1f1f1f] transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-[#1f1f1f] transition-transform duration-200 ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id={mobileMenuId}
            ref={mobileMenuRef}
            className="relative z-[60] mt-3 rounded-3xl border border-black/[0.08] bg-white p-3 shadow-[0_12px_36px_-8px_rgba(31,31,31,0.18),0_1px_2px_rgba(31,31,31,0.05)] xl:hidden"
          >
            <nav aria-label="Mobiel menu" className="flex flex-col gap-1">
              {topLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-2xl px-3 py-3 text-sm font-medium text-[#575760] transition-colors hover:bg-[#f2f3f5] hover:text-[#1f1f1f] ${linkFocus}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </Link>
              ))}

              <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#575760]">Tools</p>
              {toolLinks.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`rounded-2xl px-3 py-2.5 text-sm text-[#575760] transition-colors hover:bg-[#f2f3f5] hover:text-[#1f1f1f] ${linkFocus}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {t.label}
                </Link>
              ))}

              <Link
                href="/strategiegesprek"
                className="mt-2 rounded-full bg-[#1f1f1f] px-5 py-3 text-center text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4a9c] focus-visible:ring-offset-2"
                onClick={() => setMobileOpen(false)}
              >
                {CTA_LABEL}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
