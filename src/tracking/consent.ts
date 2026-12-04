// Consent state for the whole package. getConsent() is the single source of truth.

import { cookieNames, deleteCookie, readCookie, writeCookie } from "./cookies";

export const CONSENT_COOKIE = "evolio_consent";
/** Bump when categories or tools change, so every visitor is asked again. */
export const CONSENT_VERSION = 1;
const CONSENT_DAYS = 365;

export const CONSENT_CHANGE_EVENT = "evolio:consent-change";
export const OPEN_CONSENT_EVENT = "evolio:open-consent";

export type Consent = {
  v: number;
  date: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type GtagConsent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsent(): Consent | null {
  const raw = readCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Partial<Consent>;
    if (parsed.v !== CONSENT_VERSION) return null;
    return {
      v: CONSENT_VERSION,
      date: String(parsed.date ?? ""),
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
    };
  } catch {
    return null;
  }
}

export function gtagConsentState(consent: Pick<Consent, "analytics" | "marketing">) {
  const value = (on: boolean): GtagConsent => (on ? "granted" : "denied");
  return {
    analytics_storage: value(consent.analytics),
    ad_storage: value(consent.marketing),
    ad_user_data: value(consent.marketing),
    ad_personalization: value(consent.marketing),
  };
}

/** Cookies that may only exist with analytics consent. */
function isAnalyticsCookie(name: string) {
  return name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name === "evolio_ft" || name === "evolio_lt";
}

/** Cookies that may only exist with marketing consent. */
function isMarketingCookie(name: string) {
  return name.startsWith("_gcl") || name === "_fbp" || name === "_fbc";
}

export function setConsent(choice: { analytics: boolean; marketing: boolean }): Consent {
  const consent: Consent = {
    v: CONSENT_VERSION,
    date: new Date().toISOString(),
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
  };
  writeCookie(CONSENT_COOKIE, encodeURIComponent(JSON.stringify(consent)), CONSENT_DAYS);

  window.gtag?.("consent", "update", gtagConsentState(consent));

  // A withdrawn consent also removes what was stored under it.
  for (const name of cookieNames()) {
    if ((!consent.analytics && isAnalyticsCookie(name)) || (!consent.marketing && isMarketingCookie(name))) {
      deleteCookie(name);
    }
  }

  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_CHANGE_EVENT, { detail: consent }));
  return consent;
}

/** Opens the cookie settings panel (footer link, privacy page). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
