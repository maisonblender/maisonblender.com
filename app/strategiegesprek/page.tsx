import type { Metadata } from "next";
import StrategiegesprekClient from "./StrategiegesprekClient";

export const metadata: Metadata = {
  title: "Beheergesprek plannen | MAISON BLNDR",
  description:
    "Plan een beheergesprek van 30 minuten met Karl. Je bespreekt hoe je webshop of platform nu beheerd wordt en of maandelijks beheer past. Zonder verplichtingen.",
  alternates: { canonical: "https://maisonblender.com/strategiegesprek" },
  openGraph: {
    title: "Beheergesprek | MAISON BLNDR",
    description: "30 minuten direct met Karl: past maandelijks beheer bij jouw shop?",
    url: "https://maisonblender.com/strategiegesprek",
  },
  robots: { index: true, follow: true },
};

export default function StrategiegesprekPage() {
  return <StrategiegesprekClient />;
}
