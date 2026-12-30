import type { Metadata } from "next";
import ResultatenDashboard from "./ResultatenDashboard";

export const metadata: Metadata = {
  title: "Jouw intake-resultaten | MAISON BLNDR",
  description: "Jouw persoonlijke intake-score en aanbevelingen.",
  robots: { index: false, follow: false },
};

export default function ResultatenPage() {
  return <ResultatenDashboard />;
}
