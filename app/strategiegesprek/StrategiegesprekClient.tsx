"use client";

import { useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BeheergesprekModal from "@/components/BeheergesprekModal";
import { CheckList, Eyebrow, H1, Lead } from "@/components/site";

export default function StrategiegesprekClient() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Nav />
      <BeheergesprekModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden px-6 pb-24 pt-36 lg:pt-44">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage: "radial-gradient(circle, var(--decoration) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative z-10 mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>Beheergesprek · 30 minuten · Geen verplichtingen</Eyebrow>
              <H1>Bespreek hoe je systemen nu beheerd worden.</H1>
              <Lead>
                Een intake voor maandelijks beheer. Je praat direct met degene die bouwt en beheert.
                Je vertelt wat je draait en wat je mist, en wij zeggen eerlijk of beheer past.
              </Lead>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#1f1f1f] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#3a3a42] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4a9c] focus-visible:ring-offset-2"
              >
                Plan een beheergesprek
              </button>
              <p className="text-sm text-[#575760]">
                Liever eerst iets lezen?{" "}
                <Link href="/beheer" className="font-semibold text-[#2b4a9c] underline underline-offset-4">
                  Bekijk wat er maandelijks gebeurt
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-6 border border-black/[0.08] bg-white p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f1f1f]">
                Wat je krijgt
              </h2>
              <CheckList
                items={[
                  "Een eerlijk antwoord op de vraag of beheer bij jouw shop past",
                  "Een eerste beeld van je systemen, koppelingen en wat er ontbreekt",
                  "Duidelijkheid over welk pakket past: Basis, Beheer of Beheer & Governance",
                  "Een voorstel met scope en een vast maandbedrag, op basis van omvang",
                ]}
              />
              <p className="border-t border-black/[0.08] pt-4 text-sm leading-relaxed text-[#575760]">
                Liever bellen of mailen? Bel{" "}
                <a href="tel:+31462075060" className="font-medium text-[#1f1f1f] underline underline-offset-4">
                  +31 (0)46 207 5060
                </a>{" "}
                of mail{" "}
                <a href="mailto:info@maisonblender.com" className="font-medium text-[#1f1f1f] underline underline-offset-4">
                  info@maisonblender.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
