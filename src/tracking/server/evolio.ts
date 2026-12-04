import type { Attribution, Touch } from "../attribution";
import { trackingConfig } from "../tracking.config";

const TOUCH_KEYS: (keyof Touch)[] = [
  "channel",
  "source",
  "medium",
  "campaign",
  "term",
  "content",
  "gclid",
  "fbclid",
  "referrer",
  "landingPage",
  "timestamp",
];
const MAX_BODY_BYTES = 32 * 1024;
const TIMEOUT_MS = 5000;
const FORM_TYPE_RE = /^[a-z0-9][a-z0-9_:-]*$/;

function sanitizeTouch(input: unknown): Touch | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const touch = Object.fromEntries(
    TOUCH_KEYS.map((key) => {
      const value = raw[key];
      return [key, typeof value === "string" && value.trim() ? value.trim().slice(0, 300) : null];
    })
  ) as Touch;
  return TOUCH_KEYS.some((key) => touch[key] !== null) ? touch : null;
}

/** Keeps only the documented touch keys, so nothing else from the browser reaches Evolio. */
export function sanitizeAttribution(input: unknown): Attribution {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  return {
    firstTouch: sanitizeTouch(raw.firstTouch),
    lastTouch: sanitizeTouch(raw.lastTouch),
    currentVisit: sanitizeTouch(raw.currentVisit),
  };
}

export type EvolioLead = {
  formType: string;
  contact: { name: string; email?: string; phone?: string };
  message?: string;
  consents: { email: boolean; viber: boolean; sms: boolean };
  consentText: string;
  attribution: Attribution;
  pageUrl: string;
};

export type EvolioResult = { status: "sent" } | { status: "skipped" } | { status: "failed"; reason: string };

export function isEvolioConfigured() {
  return Boolean(process.env.EVOLIO_INGEST_URL);
}

export async function sendToEvolio(lead: EvolioLead): Promise<EvolioResult> {
  const url = process.env.EVOLIO_INGEST_URL;
  if (!url) return { status: "skipped" };
  if (!FORM_TYPE_RE.test(lead.formType)) return { status: "failed", reason: "invalid form type" };

  const payload = {
    version: 1,
    brandSlug: trackingConfig.brandSlug,
    formType: lead.formType,
    contact: lead.contact,
    ...(lead.message ? { message: lead.message } : {}),
    consents: lead.consents,
    consentText: lead.consentText,
    attribution: lead.attribution,
    pageUrl: lead.pageUrl,
    submittedAt: new Date().toISOString(),
  };

  let body = JSON.stringify(payload);
  if (Buffer.byteLength(body) > MAX_BODY_BYTES && payload.message) {
    // The message is the only large field; trim it rather than lose the lead.
    const overflow = Buffer.byteLength(body) - MAX_BODY_BYTES;
    payload.message = payload.message.slice(0, Math.max(0, payload.message.length - overflow - 64));
    body = JSON.stringify(payload);
  }
  if (Buffer.byteLength(body) > MAX_BODY_BYTES) return { status: "failed", reason: "payload too large" };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-evolio-site-key": process.env.EVOLIO_SITE_KEY ?? "",
      },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (response.status === 201 || response.ok) return { status: "sent" };
    return { status: "failed", reason: `HTTP ${response.status}` };
  } catch (error) {
    const name = error instanceof Error ? error.name : "unknown";
    return { status: "failed", reason: name === "TimeoutError" ? "timeout" : `network ${name}` };
  }
}
