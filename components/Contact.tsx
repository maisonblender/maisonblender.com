import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#2c3e50] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b3c3f1]">Contact</span>
          <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px]">
            Een vraag? Stuur MAISON BLNDR een bericht.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-white/75">
            Liever direct een afspraak voor een beheergesprek?{" "}
            <Link
              href="/strategiegesprek"
              className="font-medium text-white underline underline-offset-4 hover:text-[#b3c3f1]"
            >
              Plan het hier
            </Link>
            . We beantwoorden een bericht meestal binnen één werkdag.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-2">
          <ContactForm />

          <div className="flex flex-col gap-8 lg:pt-2">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-white/60">Telefoon</span>
              <a href="tel:+31462075060" className="text-white transition-colors hover:text-white/70">
                +31 (0)46 207 5060
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-white/60">E-mail</span>
              <a href="mailto:info@maisonblender.com" className="text-white transition-colors hover:text-white/70">
                info@maisonblender.com
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-white/60">Adres</span>
              <span className="text-white/75">
                Burg. Coonenplein 37
                <br />
                6141BZ Sittard
              </span>
              <div className="mt-3 flex flex-col gap-1 text-white/75">
                <span>KvK 14080126</span>
                <span>BTW ID NL001832932B87</span>
                <span>MAISON BLNDR is een handelsnaam van Applemooz</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
