// The Digital Wash traffic-dashboard tag: one Google Analytics 4 property per
// artist site, loaded ONLY after the visitor grants the Analytics category.
// Identical on every artist site; each site passes its own measurement ID from
// injectScripts.ts. It sits alongside the label's own tags and never replaces
// or reconfigures them.
//
// Why Analytics and nothing more:
//   - The tag behind the ID holds a single GA4 destination: no ad, remarketing
//     or conversion tags.
//   - Google Signals and ad personalization are switched off for this property
//     in the config call below, so its data is never used for advertising, even
//     for a visitor who also granted the Advertising category.
//   - Consent Mode v2 is sent before the tag loads, so it honours the visitor's
//     exact choice (and a Global Privacy Control signal, via readConsent).
//
// Nothing here runs before consent and there is no <noscript> fallback. When
// Analytics is withdrawn the consent manager clears the _ga cookies and reloads
// the page (see privacy.ts), after which this never runs.
//
// Client-side route changes need no extra call: GA4's enhanced measurement
// records browser-history changes itself, and calling it again would double
// count.

import type { Consent } from "./consent";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const SCRIPT_ID = "site-analytics-gtag";
const configured = new Set<string>();

/** True when a gtag command of this kind ("consent", "js") is already queued. */
function queued(w: GtagWindow, command: string): boolean {
  return (w.dataLayer ?? []).some(
    (entry) => typeof entry === "object" && entry !== null && (entry as { 0?: unknown })[0] === command,
  );
}

/**
 * Load the site's GA4 property if (and only if) Analytics is granted.
 * Idempotent; call it last in applyConsent, after the label's tags.
 */
export function applySiteAnalytics(measurementId: string, consent: Consent): void {
  if (typeof window === "undefined" || !measurementId || !consent.analytics) return;
  const w = window as GtagWindow;

  w.dataLayer = w.dataLayer ?? [];
  if (!w.gtag) {
    // gtag.js only reads Arguments objects off the dataLayer, not arrays.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }

  // Always restate the visitor's full choice, so this tag never depends on
  // what another tag on the page set (or left denied) before it.
  const ads = consent.advertising ? "granted" : "denied";
  w.gtag("consent", queued(w, "consent") ? "update" : "default", {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: "granted",
  });

  if (configured.has(measurementId)) return;
  configured.add(measurementId);

  if (!queued(w, "js")) w.gtag("js", new Date());
  w.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  // If another tag on the page already loaded Google's gtag.js library, that
  // library picks up the config call above and loads this property itself.
  // Adding a second copy of the library makes the two race, and on a page
  // whose other tag starts from "analytics denied" the first page view can go
  // out flagged as denied. So only load the library when it is not there yet.
  const libraryPresent = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
  if (!libraryPresent && !document.getElementById(SCRIPT_ID)) {
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(s);
  }
}
