"use client";

import { useState } from "react";
import { Eyebrow, H2 } from "@/components/site";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FAQ({
  items,
  eyebrow = "Veelgestelde vragen",
  title = "Concrete antwoorden.",
  id = "faq",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  id?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section id={id} className="relative border-t border-black/[0.06] bg-white px-6 py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <H2>{title}</H2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16">
          {items.map((faq, i) => (
            <div key={faq.question} className="border-b border-black/[0.08]">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4a9c] focus-visible:ring-offset-2"
                aria-expanded={openIndex === i}
                aria-controls={`${id}-panel-${i}`}
              >
                <span className="text-base font-semibold leading-snug text-[#1f1f1f]">
                  {faq.question}
                </span>
                <span
                  className="mt-0.5 shrink-0 text-[#575760] transition-transform duration-200"
                  style={{ transform: openIndex === i ? "rotate(45deg)" : "none" }}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div id={`${id}-panel-${i}`} role="region" hidden={openIndex !== i}>
                {openIndex === i && (
                  <p className="pb-6 text-sm leading-relaxed text-[#575760] sm:text-base">{faq.answer}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
