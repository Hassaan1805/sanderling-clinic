/**
 * Optional, privacy-friendly analytics (Plausible). Off unless
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. When it is on, the script loads
 * only after the visitor accepts the cookie notice.
 *
 * NEXT_PUBLIC_* values are inlined at build time: redeploy after changing them.
 */
export const analyticsDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() ?? "";

/** Override for self-hosted Plausible or a proxied script. */
export const analyticsScriptSrc =
  process.env.NEXT_PUBLIC_PLAUSIBLE_SRC?.trim() || "https://plausible.io/js/script.js";

export const analyticsEnabled = analyticsDomain.length > 0;

export type Consent = "granted" | "denied" | "unset";

const consentKey = "analytics-consent";
/** Plausible's own opt-out flag: its script stops sending events when this is "true". */
const plausibleIgnoreKey = "plausible_ignore";

const listeners = new Set<() => void>();

export function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(consentKey);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    // Storage blocked (private mode, strict settings): ask again each visit.
    return "unset";
  }
}

export function writeConsent(consent: Consent) {
  try {
    if (consent === "unset") {
      window.localStorage.removeItem(consentKey);
    } else {
      window.localStorage.setItem(consentKey, consent);
    }
    // Declining after accepting: the script may already be on the page,
    // so tell it to stop tracking straight away.
    if (consent === "granted") {
      window.localStorage.removeItem(plausibleIgnoreKey);
    } else {
      window.localStorage.setItem(plausibleIgnoreKey, "true");
    }
  } catch {
    // Ignore: the choice then lasts for this page view only.
  }
  listeners.forEach((listener) => listener());
}

/** For useSyncExternalStore: updates on changes in this tab and in other tabs. */
export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
