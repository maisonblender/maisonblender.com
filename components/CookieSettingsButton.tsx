"use client";

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/CookieBanner";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a7a5c] focus-visible:ring-offset-2";

export default function CookieSettingsButton({
  className = "hover:text-[#1f1f1f] transition-colors",
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className={`${className} ${FOCUS_RING}`}
    >
      Cookie-instellingen
    </button>
  );
}
