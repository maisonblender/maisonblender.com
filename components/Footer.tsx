import Link from "next/link";

const linkClass = "transition-colors hover:text-black focus-visible:underline focus-visible:underline-offset-4";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.08] bg-white px-6 py-14 text-[#1f1f1f]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- statisch SVG-logo, geen Image-optimalisatie nodig */}
          <img src="/maison-blender-logo-black.svg" alt="MAISON BLNDR" className="h-5 w-auto" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#575760]">
            Maatwerksystemen, AI-workflows en e-commerce, gebouwd en beheerd voor een vast bedrag
            per maand. Wie bouwt, beheert ook.
          </p>
          <div className="mt-5 space-y-1 text-sm leading-relaxed text-[#1f1f1f]">
            <p>Burgemeester Coonenplein 37</p>
            <p>6141BZ Sittard, NL</p>
            <p>
              T:{" "}
              <a href="tel:+31462075060" className={linkClass}>
                +31 (0)46 207 5060
              </a>
            </p>
            <p>
              E:{" "}
              <a href="mailto:info@maisonblender.com" className={linkClass}>
                info@maisonblender.com
              </a>
            </p>
            <p>KvK 14080126 · BTW: NL001832932B87</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#1f1f1f]">Systemen &amp; beheer</h3>
          <nav aria-label="Beheer" className="mt-4 flex flex-col gap-3 text-sm text-[#1f1f1f]">
            <Link href="/systemen" className={linkClass}>Systemen</Link>
            <Link href="/beheer" className={linkClass}>Wat er maandelijks gebeurt</Link>
            <Link href="/agentic-readiness" className={linkClass}>Agentic Readiness</Link>
            <Link href="/governance" className={linkClass}>Governance</Link>
            <Link href="/over" className={linkClass}>Over MAISON BLNDR</Link>
            <Link href="/strategiegesprek" className={`${linkClass} font-medium`}>Beheergesprek plannen →</Link>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#1f1f1f]">Tools &amp; kennis</h3>
          <nav aria-label="Tools en kennis" className="mt-4 flex flex-col gap-3 text-sm text-[#1f1f1f]">
            <Link href="/toegankelijkheidsaudit" className={linkClass}>Toegankelijkheidsaudit</Link>
            <Link href="/quickscan" className={linkClass}>Beheer &amp; Governance Intake</Link>
            <Link href="/brand-ambassador" className={linkClass}>Brand Presence (demo)</Link>
            <Link href="/eu-ai-act" className={linkClass}>EU AI Act</Link>
            <Link href="/labs" className={linkClass}>Labs</Link>
          </nav>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-black/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#1f1f1f]">
          © {year} MAISON BLNDR · MAISON BLNDR is een handelsnaam van Applemooz.
        </p>
        <nav aria-label="Juridisch" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#575760]">
          <Link href="/privacybeleid" className="transition-colors hover:text-[#1f1f1f]">
            Privacybeleid
          </Link>
          <Link href="/toegankelijkheidsverklaring" className="transition-colors hover:text-[#1f1f1f]">
            Toegankelijkheidsverklaring
          </Link>
        </nav>
      </div>
    </footer>
  );
}
