// Visit source ("touch") for every visit. Stored in evolio_ft / evolio_lt cookies only
// with analytics consent; without it, only the current visit is kept in memory.

import { getConsent } from "./consent";
import { readCookie, writeCookie } from "./cookies";

export type Channel = "organic_search" | "gbp" | "paid" | "ai_assistant" | "referral" | "direct";

export type Touch = {
  channel: Channel | null;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  term: string | null;
  content: string | null;
  gclid: string | null;
  fbclid: string | null;
  referrer: string | null;
  landingPage: string | null;
  timestamp: string | null;
};

export type Attribution = {
  firstTouch: Touch | null;
  lastTouch: Touch | null;
  currentVisit: Touch | null;
};

export const FIRST_TOUCH_COOKIE = "evolio_ft";
export const LAST_TOUCH_COOKIE = "evolio_lt";
const TOUCH_DAYS = 90;
const MAX_VALUE = 300;

const SEARCH_HOSTS = /(^|\.)(google|bing|yahoo|duckduckgo|yandex|ecosia|baidu|seznam|startpage|qwant|brave)\./;
const AI_HOSTS =
  /(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com|meta\.ai|deepseek\.com|grok\.com)$/;
const AI_SOURCES = /^(chatgpt(\.com)?|openai|perplexity|claude|gemini|copilot|deepseek|grok)/;
const PAID_MEDIUMS = /^(cpc|ppc|paid|paidsearch|paid_search|paidsocial|paid_social|display|cpm|ads?)$/;

function clean(value: string | null | undefined): string | null {
  const trimmed = (value ?? "").trim();
  return trimmed ? trimmed.slice(0, MAX_VALUE) : null;
}

function hostOf(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function guessChannel(touch: Omit<Touch, "channel">, referrerHost: string | null): Channel {
  const source = (touch.source ?? "").toLowerCase();
  const medium = (touch.medium ?? "").toLowerCase();

  if (touch.gclid || PAID_MEDIUMS.test(medium)) return "paid";
  if (medium === "gbp" || medium === "maps" || source === "gbp") return "gbp";
  if (AI_SOURCES.test(source) || (referrerHost && AI_HOSTS.test(referrerHost))) return "ai_assistant";
  if (medium === "organic" || (referrerHost && SEARCH_HOSTS.test(referrerHost))) return "organic_search";
  if (source || medium || referrerHost) return "referral";
  return "direct";
}

/** Builds the touch for the page the visitor landed on. */
export function buildTouch(href: string, referrer: string): { touch: Touch; internal: boolean } {
  const url = new URL(href);
  const params = url.searchParams;
  const referrerHost = hostOf(referrer);
  const internal = referrerHost === url.hostname.toLowerCase();

  const base = {
    source: clean(params.get("utm_source")),
    medium: clean(params.get("utm_medium")),
    campaign: clean(params.get("utm_campaign")),
    term: clean(params.get("utm_term")),
    content: clean(params.get("utm_content")),
    gclid: clean(params.get("gclid")),
    fbclid: clean(params.get("fbclid")),
    referrer: internal ? null : clean(referrer),
    // Path only: query strings can carry personal data.
    landingPage: clean(url.pathname),
    timestamp: new Date().toISOString(),
  };

  return { touch: { channel: guessChannel(base, internal ? null : referrerHost), ...base }, internal };
}

function hasCampaign(touch: Touch) {
  return Boolean(touch.source || touch.medium || touch.campaign || touch.gclid || touch.fbclid);
}

function readTouch(name: string): Touch | null {
  const raw = readCookie(name);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Record<string, unknown>;
    const keys: (keyof Touch)[] = [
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
    return Object.fromEntries(
      keys.map((key) => [key, typeof parsed[key] === "string" ? clean(parsed[key] as string) : null])
    ) as Touch;
  } catch {
    return null;
  }
}

function writeTouch(name: string, touch: Touch) {
  writeCookie(name, encodeURIComponent(JSON.stringify(touch)), TOUCH_DAYS);
}

let currentVisit: Touch | null = null;
let currentIsContinuation = false;

/** Call once per page load (client). */
export function initAttribution() {
  if (currentVisit || typeof window === "undefined") return;
  const { touch, internal } = buildTouch(location.href, document.referrer);
  currentVisit = touch;
  // A reload or a link from our own pages continues the visit, it is not a new source.
  currentIsContinuation = internal && !hasCampaign(touch);
  persistAttribution();
}

/** Writes evolio_ft (first time only) and evolio_lt, if analytics consent exists. */
export function persistAttribution() {
  if (!currentVisit || !getConsent()?.analytics) return;
  if (!readTouch(FIRST_TOUCH_COOKIE)) writeTouch(FIRST_TOUCH_COOKIE, currentVisit);
  if (!currentIsContinuation || !readTouch(LAST_TOUCH_COOKIE)) writeTouch(LAST_TOUCH_COOKIE, currentVisit);
}

export function getAttribution(): Attribution {
  const consented = getConsent()?.analytics === true;
  return {
    firstTouch: consented ? readTouch(FIRST_TOUCH_COOKIE) : null,
    lastTouch: consented ? readTouch(LAST_TOUCH_COOKIE) : null,
    currentVisit,
  };
}
