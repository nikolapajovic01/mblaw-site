"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { trackingConfig } from "./tracking.config";
import { CONSENT_CHANGE_EVENT, getConsent, type Consent } from "./consent";
import { initAttribution, persistAttribution } from "./attribution";
import { setTrackingEnabled, trackClick } from "./track";

let gaStarted = false;

/**
 * Loads GA4 only after analytics consent (production only), keeps the visit source,
 * and listens for clicks on phone, email, WhatsApp, Viber, map and CTA links.
 */
export default function TrackingProvider({ enabled }: { enabled: boolean }) {
  const [loadGa, setLoadGa] = useState(false);
  const gaId = trackingConfig.ga4MeasurementId;

  useEffect(() => {
    setTrackingEnabled(enabled);
    initAttribution();

    function apply(consent: Consent | null) {
      if (!consent?.analytics) return;
      persistAttribution();
      if (enabled && gaId && window.gtag && !gaStarted) {
        gaStarted = true;
        window.gtag("js", new Date());
        window.gtag("config", gaId);
        setLoadGa(true);
      }
    }

    apply(getConsent());
    const onChange = (event: Event) => apply((event as CustomEvent<Consent>).detail);
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, [enabled, gaId]);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element) trackClick(event.target);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [enabled]);

  if (!loadGa || !gaId) return null;
  return <Script id="ga4" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />;
}
