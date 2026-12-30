"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ShoppingBag, ScanSearch, Workflow, ShieldCheck, HelpCircle, MapPin, Monitor } from "lucide-react";
import { useFocusTrap } from "@/lib/a11y/useFocusTrap";

const CALENDAR_BOOKING_URL = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2r1GurynCuZKWNZ2LANHLHlc7cbHzbeI3NRwVZJNCj5hrzqsuhRr-SLBbidFplYf1lb_8lHOw5";

type Step =
  | "platform"
  | "focus"
  | "omvang"
  | "timeline"
  | "vergadertype"
  | "contact"
  | "boek";

interface Answers {
  platform?: string;
  focus?: string;
  omvang?: string;
  timeline?: string;
  vergadertype?: string;
  naam?: string;
  email?: string;
  bedrijf?: string;
}

// Steps that count toward progress (excludes branches and final booking screen)
const FLOW: Step[] = ["platform", "focus", "omvang", "timeline", "vergadertype", "contact", "boek"];
const NUMBERED_STEPS = FLOW.filter((s) => s !== "boek");

function stepNumber(step: Step): number {
  return NUMBERED_STEPS.indexOf(step as typeof NUMBERED_STEPS[number]) + 1;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function BeheergesprekModal({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>("platform");
  const [answers, setAnswers] = useState<Answers>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const onEscape = useCallback(() => {
    onClose();
  }, [onClose]);

  useFocusTrap({
    active: open,
    containerRef: panelRef,
    onEscape,
    restoreFocus: true,
  });

  useEffect(() => {
    if (!open) return;
    /* eslint-disable react-hooks/set-state-in-effect -- reset wizard bij openen dialoog */
    setStep("platform");
    setAnswers({});
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const currentStep = stepNumber(step);
  const totalSteps = NUMBERED_STEPS.length;

  function pick(key: keyof Answers, value: string) {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);

    const idx = FLOW.indexOf(step);
    if (idx !== -1 && idx < FLOW.length - 1) {
      setStep(FLOW[idx + 1]);
    }
  }

  function back() {
    const idx = FLOW.indexOf(step);
    if (idx > 0) setStep(FLOW[idx - 1]);
  }

  const optionClass =
    "group w-full flex items-center justify-between gap-3 border border-black/10 bg-white px-5 py-4 text-sm font-medium text-[#1f1f1f] transition-all hover:border-[#1f1f1f] hover:shadow-sm cursor-pointer text-left";
  const selectedClass = "border-[#1f1f1f] bg-[#f7f7f8] shadow-sm";

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="beheergesprek-title"
    >
      <div
        role="presentation"
        tabIndex={-1}
        className="absolute inset-0 z-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-[#f2f3f5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/8 px-6 py-5">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">
              Beheergesprek
            </span>
            {step !== "boek" && (
              <div className="flex items-center gap-1">
                {NUMBERED_STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all ${
                      i < currentStep ? "bg-[#1f1f1f] w-5" : "bg-black/15 w-3"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-[#575760] transition-colors hover:text-[#1f1f1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4a9c] focus-visible:ring-offset-2"
            aria-label="Sluiten"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {step === "platform" && (
            <StepCard
              eyebrow={`Stap 1 van ${totalSteps}`}
              title="Waar draait je systeem op?"
              subtitle="MAISON BLNDR beheert Shopify, WordPress/WooCommerce, maatwerkplatforms en bedrijfsapplicaties."
            >
              {[
                { label: "Shopify", Icon: ShoppingBag },
                { label: "WordPress / WooCommerce", Icon: ShoppingBag },
                { label: "Maatwerk platform of bedrijfsapplicatie", Icon: ShoppingBag },
                { label: "Anders of weet ik niet", Icon: HelpCircle },
              ].map(({ label, Icon }) => (
                <button
                  type="button"
                  key={label}
                  className={`${optionClass} ${answers.platform === label ? selectedClass : ""}`}
                  onClick={() => pick("platform", label)}
                >
                  <span className="flex items-center gap-3"><Icon className="h-4 w-4 shrink-0 text-[#575760]" strokeWidth={1.5} />{label}</span>
                  <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
                </button>
              ))}
            </StepCard>
          )}

          {step === "focus" && (
            <StepCard
              eyebrow={`Stap 2 van ${totalSteps}`}
              title="Wat wil je beheerd hebben?"
              subtitle="Kies wat nu het meest speelt."
            >
              {[
                { label: "Platform & applicaties: updates, security, back-ups", Icon: ShoppingBag },
                { label: "Agentic readiness (webshops): catalogus, UCP, checkout", Icon: ScanSearch },
                { label: "AI-workflows", Icon: Workflow },
                { label: "Governance: wat mag AI bij mij", Icon: ShieldCheck },
                { label: "Ik weet het nog niet", Icon: HelpCircle },
              ].map(({ label, Icon }) => (
                <button
                  type="button"
                  key={label}
                  className={`${optionClass} ${answers.focus === label ? selectedClass : ""}`}
                  onClick={() => pick("focus", label)}
                >
                  <span className="flex items-center gap-3"><Icon className="h-4 w-4 shrink-0 text-[#575760]" strokeWidth={1.5} />{label}</span>
                  <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
                </button>
              ))}
            </StepCard>
          )}

          {step === "omvang" && (
            <StepCard
              eyebrow={`Stap 3 van ${totalSteps}`}
              title="Hoe groot is je systeem ongeveer?"
              subtitle="Omvang bepaalt het vaste maandbedrag. Een schatting is genoeg."
            >
              {[
                "Eén systeem of shop, overzichtelijk",
                "Eén systeem of shop, uitgebreid",
                "Meerdere systemen of veel koppelingen",
                "Weet ik niet",
              ].map((label) => (
                <button
                  type="button"
                  key={label}
                  className={`${optionClass} ${answers.omvang === label ? selectedClass : ""}`}
                  onClick={() => pick("omvang", label)}
                >
                  <span>{label}</span>
                  <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
                </button>
              ))}
            </StepCard>
          )}

          {step === "timeline" && (
            <StepCard eyebrow={`Stap 4 van ${totalSteps}`} title="Wanneer wil je starten?">
              {[
                { label: "Zo snel mogelijk", sub: "Binnen 1 maand" },
                { label: "Binnenkort", sub: "1 - 3 maanden" },
                { label: "Nog aan het verkennen", sub: "Geen harde deadline" },
              ].map(({ label, sub }) => (
                <button
                  type="button"
                  key={label}
                  className={`${optionClass} ${answers.timeline === label ? selectedClass : ""}`}
                  onClick={() => pick("timeline", label)}
                >
                  <span className="flex flex-col">
                    <span>{label}</span>
                    <span className="text-xs text-[#575760] mt-0.5">{sub}</span>
                  </span>
                  <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
                </button>
              ))}
            </StepCard>
          )}

          {step === "vergadertype" && (
            <StepCard
              eyebrow={`Stap 5 van ${totalSteps}`}
              title="Hoe wil je afspreken?"
              
            >
              <button
                type="button"
                className={`${optionClass} ${answers.vergadertype === "Op locatie" ? selectedClass : ""}`}
                onClick={() => pick("vergadertype", "Op locatie")}
              >
                  <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-[#575760]" strokeWidth={1.5} /> Op locatie</span>
                <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
              </button>
              <button
                type="button"
                className={`${optionClass} ${answers.vergadertype === "Online via Google Meet" ? selectedClass : ""}`}
                onClick={() => pick("vergadertype", "Online via Google Meet")}
              >
                <span className="flex flex-col">
                  <span className="flex items-center gap-2"><Monitor className="h-4 w-4 shrink-0 text-[#575760]" strokeWidth={1.5} /> Online via Google Meet</span>
                  <span className="text-xs text-[#575760] mt-0.5 ml-6">Je ontvangt de Meet-link in de agenda-uitnodiging</span>
                </span>
                <span className="text-black/30 group-hover:text-black/60 transition-colors">→</span>
              </button>
            </StepCard>
          )}

          {step === "contact" && (
            <ContactStep answers={answers} setAnswers={setAnswers} totalSteps={totalSteps} onNext={() => setStep("boek")} />
          )}

          {step === "boek" && (
            <BoekStep answers={answers} onClose={onClose} />
          )}
        </div>

        {/* Back navigation */}
        {step !== "platform" && step !== "boek" && (
          <div className="border-t border-black/8 px-6 py-4">
            <button type="button" onClick={back} className="text-xs text-[#575760] transition-colors hover:text-[#1f1f1f]">
              ← Vorige stap
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StepCard({ eyebrow, title, subtitle, children }: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">{eyebrow}</span>
        <h2
          id="beheergesprek-title"
          className="text-xl font-black tracking-tight text-[#1f1f1f]"
          style={{ letterSpacing: "-0.5px" }}
        >
          {title}
        </h2>
        {subtitle && <p className="text-sm text-[#575760] leading-relaxed">{subtitle}</p>}
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function ContactStep({ answers, setAnswers, totalSteps, onNext }: {
  answers: Answers;
  setAnswers: (a: Answers) => void;
  totalSteps: number;
  onNext: () => void;
}) {
  const [naam, setNaam] = useState(answers.naam ?? "");
  const [email, setEmail] = useState(answers.email ?? "");
  const [bedrijf, setBedrijf] = useState(answers.bedrijf ?? "");
  const [error, setError] = useState("");
  const hasError = Boolean(error);

  function handleNext() {
    if (!naam.trim() || !email.trim()) {
      setError("Vul je naam en e-mailadres in.");
      return;
    }
    if (!email.includes("@")) {
      setError("Vul een geldig e-mailadres in.");
      return;
    }
    setAnswers({ ...answers, naam, email, bedrijf });
    onNext();
  }

  const inputClass =
    "w-full border border-black/10 bg-white px-4 py-3 text-sm text-[#1f1f1f] placeholder-[#6b6b75] outline-none focus:border-[#1f1f1f] transition-colors";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">
          Stap {totalSteps} van {totalSteps}
        </span>
        <h2
          id="beheergesprek-title"
          className="text-xl font-black tracking-tight text-[#1f1f1f]"
          style={{ letterSpacing: "-0.5px" }}
        >
          Met wie spreken we?
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="beheer-contact-naam" className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">
              Naam <span className="text-[#6b6b75]">*</span>
            </label>
            <input
              id="beheer-contact-naam"
              type="text"
              value={naam}
              onChange={(e) => setNaam(e.target.value)}
              placeholder="Jan de Vries"
              className={inputClass}
              aria-invalid={hasError}
              aria-describedby={hasError ? "beheer-contact-error" : undefined}
              autoComplete="name"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="beheer-contact-bedrijf" className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">
              Bedrijf
            </label>
            <input
              id="beheer-contact-bedrijf"
              type="text"
              value={bedrijf}
              onChange={(e) => setBedrijf(e.target.value)}
              placeholder="Bedrijfsnaam"
              className={inputClass}
              aria-invalid={hasError}
              aria-describedby={hasError ? "beheer-contact-error" : undefined}
              autoComplete="organization"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="beheer-contact-email" className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">
            E-mail <span className="text-[#6b6b75]">*</span>
          </label>
          <input
            id="beheer-contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jan@bedrijf.nl"
            className={inputClass}
            aria-invalid={hasError}
            aria-describedby={hasError ? "beheer-contact-error" : undefined}
            autoComplete="email"
          />
        </div>
        {error && (
          <p id="beheer-contact-error" role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={handleNext}
          className="mt-1 w-full rounded-full bg-[#1f1f1f] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-[#3a3a42] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2f3f5]"
        >
          Doorgaan →
        </button>
      </div>
    </div>
  );
}

function BoekStep({ answers, onClose }: { answers: Answers; onClose: () => void }) {
  void onClose;
  const isOnline = answers.vergadertype === "Online via Google Meet";

  // Lijnen op '\n' joinen en daarna URL-encoden — anders breekt elk '&' in de
  // user-input de mailto-link of voegt een onbedoelde nieuwe parameter toe.
  const emailBodyRaw = [
    `Naam: ${answers.naam ?? ""}`,
    `Bedrijf: ${answers.bedrijf ?? ""}`,
    `Platform: ${answers.platform ?? ""}`,
    `Wil beheerd hebben: ${answers.focus ?? ""}`,
    `Omvang: ${answers.omvang ?? ""}`,
    `Timeline: ${answers.timeline ?? ""}`,
    `Vergadervoorkeur: ${answers.vergadertype ?? ""}`,
  ].join("\n");
  const emailBody = encodeURIComponent(emailBodyRaw);
  const emailSubject = encodeURIComponent(
    `Beheergesprek aanvraag${answers.bedrijf ? ` - ${answers.bedrijf}` : ""}`
  );
  const mailtoHref = `mailto:info@maisonblender.com?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-medium uppercase tracking-widest text-[#575760]">Klaar</span>
        <h2
          id="beheergesprek-title"
          className="text-xl font-black tracking-tight text-[#1f1f1f]"
          style={{ letterSpacing: "-0.5px" }}
        >
          Plan je beheergesprek
        </h2>
        <p className="text-sm text-[#575760] leading-relaxed">
          30 minuten met MAISON BLNDR. Je vertelt hoe je systemen nu beheerd worden en wat je mist. Wij zeggen
          eerlijk of beheer past en wat dat ongeveer inhoudt.
          {isOnline && " Je ontvangt de Google Meet-link automatisch in de agenda-uitnodiging."}
        </p>
      </div>

      {answers.vergadertype && (
        <div className="flex items-center gap-2 rounded bg-white border border-black/8 px-4 py-2.5 text-xs text-[#575760]">
          <span>{isOnline ? <Monitor className="h-4 w-4 text-[#575760]" strokeWidth={1.5} /> : <MapPin className="h-4 w-4 text-[#575760]" strokeWidth={1.5} />}</span>
          <span>{isOnline ? "Online via Google Meet" : "Op locatie"}</span>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <a
          href={CALENDAR_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-full items-center justify-between rounded-full bg-[#1f1f1f] px-8 py-5 text-sm font-bold text-white transition-all hover:bg-[#3a3a42] hover:shadow-lg"
        >
          <span>Kies een datum in de agenda</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-black/10" />
          <span className="text-xs text-[#575760]">of</span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        <a
          href={mailtoHref}
          className="group flex w-full items-center justify-between border border-black/10 bg-white px-8 py-4 text-sm font-medium text-[#1f1f1f] transition-all hover:border-black/20 hover:shadow-sm"
        >
          <span>Stuur een e-mail</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>

        <a
          href="tel:+31462075060"
          className="group flex w-full items-center justify-between border border-black/10 bg-white px-8 py-4 text-sm font-medium text-[#1f1f1f] transition-all hover:border-black/20 hover:shadow-sm"
        >
          <span>Bel MAISON BLNDR: +31 (0)46 207 5060</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>

      <p className="text-xs text-[#6b6b75]">Geen verplichtingen. Past beheer niet bij je situatie, dan hoor je dat.</p>
    </div>
  );
}
