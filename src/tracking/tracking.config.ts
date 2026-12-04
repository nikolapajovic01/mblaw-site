// Evolio tracking paket (v1.3): the only file that changes from site to site.
// Secrets live in server-only env vars (never NEXT_PUBLIC_): EVOLIO_INGEST_URL,
// EVOLIO_SITE_KEY, ALERT_EMAIL.

export type ConsentProvider = "evolio" | "cookiebot" | "cookieyes" | "other";
export type MarketingChannel = "email" | "viber" | "sms";

/** Contact form area slugs (practiceMenuGroups) that become their own form type. */
export const CONTACT_AREA_SLUGS = [
  "korporativno-pravo",
  "krivicno-i-prekrsajno-pravo",
  "gradjansko-pravo",
  "nepokretnosti",
  "prava-stranaca",
  "poresko-i-carinsko-pravo",
  "ostale-oblasti-rada",
] as const;

export type ContactAreaSlug = (typeof CONTACT_AREA_SLUGS)[number];

export const trackingConfig = {
  brandSlug: "mblaw",
  ga4MeasurementId: "G-36GHE8KWGH" as string | null,
  gtmId: null as string | null,
  googleAdsId: null as string | null,
  googleAdsConversionLabels: null as Record<string, string> | null,
  metaPixelId: null as string | null,
  // Never for this site: a law firm does not record visitor sessions.
  clarityProjectId: null as string | null,
  consentProvider: "evolio" as ConsentProvider,
  // "kontakt" without an area, otherwise "kontakt:<area slug>".
  formTypes: ["kontakt", ...CONTACT_AREA_SLUGS.map((slug) => `kontakt:${slug}`)],
  marketingChannels: ["email"] as MarketingChannel[],
} as const;

export function contactFormType(areaSlug: string | null | undefined): string {
  return areaSlug && (CONTACT_AREA_SLUGS as readonly string[]).includes(areaSlug)
    ? `kontakt:${areaSlug}`
    : "kontakt";
}

/**
 * Production only. Static pages read this at build time, so it is passed from the
 * server layout to the client as a prop (no NEXT_PUBLIC_ variable needed).
 */
export function isTrackingEnabled(): boolean {
  return process.env.VERCEL_ENV === "production";
}
