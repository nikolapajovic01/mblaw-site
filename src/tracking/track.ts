// GA4 events. Never pass personal data (names, emails, phone numbers, message text).

import { getConsent } from "./consent";

export type TrackEvents = {
  generate_lead: { form_type: string };
  click_phone: Record<string, never>;
  click_email: Record<string, never>;
  click_whatsapp: Record<string, never>;
  click_viber: Record<string, never>;
  click_directions: Record<string, never>;
  click_cta: { cta_name: string };
};

export type TrackEvent = keyof TrackEvents;

let enabled = false;

/** Set once by TrackingProvider from the server's isTrackingEnabled(). */
export function setTrackingEnabled(value: boolean) {
  enabled = value;
}

export function isClientTrackingEnabled() {
  return enabled;
}

export function track<E extends TrackEvent>(event: E, ...[params]: TrackEvents[E] extends Record<string, never> ? [] : [TrackEvents[E]]) {
  if (!enabled || typeof window === "undefined" || !window.gtag) return;
  if (!getConsent()?.analytics) return;
  window.gtag("event", event, { ...(params ?? {}), page_path: location.pathname });
}

/** Maps a clicked element to an event. Explicit data-track-cta wins over the href. */
export function trackClick(target: Element) {
  const cta = target.closest<HTMLElement>("[data-track-cta]");
  if (cta?.dataset.trackCta) {
    track("click_cta", { cta_name: cta.dataset.trackCta.slice(0, 100) });
    return;
  }

  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;
  const href = link.getAttribute("href") ?? "";
  const lower = href.toLowerCase();

  if (lower.startsWith("tel:")) return track("click_phone");
  if (lower.startsWith("mailto:")) return track("click_email");
  if (lower.startsWith("viber:")) return track("click_viber");

  let host = "";
  let path = "";
  try {
    const url = new URL(href, location.href);
    host = url.hostname.toLowerCase();
    path = url.pathname.toLowerCase();
  } catch {
    return;
  }
  if (host === "wa.me" || host === "api.whatsapp.com" || host === "web.whatsapp.com") return track("click_whatsapp");
  if (host === "maps.app.goo.gl" || host === "maps.google.com" || (/(^|\.)google\.[a-z.]+$/.test(host) && path.startsWith("/maps"))) {
    return track("click_directions");
  }
  if (host === "t.me") return track("click_cta", { cta_name: "telegram" });
}
