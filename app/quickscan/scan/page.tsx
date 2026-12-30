import type { Metadata } from "next";
import ScanForm from "./ScanForm";

export const metadata: Metadata = {
  title: "Beheer & Governance Intake | MAISON BLNDR",
  description: "Vul de gratis Beheer & Governance Intake in — 5 pijlers, 22 vragen, ~10 minuten.",
  robots: { index: false, follow: false },
};

export default function ScanPage() {
  return <ScanForm />;
}
