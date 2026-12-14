import { defineQuery } from "next-sanity";
import { client } from "@/sanity/lib/client";

/**
 * Pravni vodič za pogođene eksplozijom u Bariču (12. decembar 2026).
 *
 * Sadržaj se uređuje u Sanity Studiju: "Vodič: Barič" (dokument ID "baricGuide",
 * šema src/sanity/schemaTypes/baricGuide.ts). Dok je "Nacrt" uključen, stranica je
 * noindex, nije u sitemap-u, nosi oznaku nacrta, a traka na vrhu sajta se vidi
 * samo lokalno (next dev). Stranica postoji samo na srpskom (/sr/vodic-baric).
 */

export const BARIC_GUIDE_PATH = "/vodic-baric";

export type GuideBlock =
  | { _type: "guideParagraph"; _key: string; text: string }
  | { _type: "guideList"; _key: string; items: string[] }
  | { _type: "guideChecklist"; _key: string; items: string[] }
  | { _type: "guideNote"; _key: string; title?: string; text: string }
  | { _type: "guideCards"; _key: string; items: { _key: string; title: string; text: string }[] }
  | { _type: "guideStats"; _key: string; items: { _key: string; value: string; label: string }[] }
  | { _type: "guideTodo"; _key: string; text: string };

export type BaricGuide = {
  draft: boolean;
  updated: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  lead: string;
  readingTime: string;
  keyPoints: string[];
  guideKind?: string;
  disclaimer?: string;
  sections: { _key: string; id: string; heading: string; blocks: GuideBlock[] }[];
  faq: { _key: string; q: string; a: string }[];
  resourcesHeading: string;
  resources: { _key: string; label: string; value?: string }[];
  contactHeading: string;
  contactText: string;
  closingNote?: string;
  bannerLabel: string;
  bannerText: string;
  bannerTextShort?: string;
  bannerCta: string;
  metaTitle: string;
  metaDescription: string;
};

export type BaricBanner = Pick<BaricGuide, "draft" | "bannerLabel" | "bannerText" | "bannerTextShort" | "bannerCta">;

const GUIDE_QUERY = defineQuery(`
  *[_id == "baricGuide"][0] {
    "draft": coalesce(draft, true),
    updated, eyebrow, title, subtitle, lead, readingTime, guideKind, disclaimer,
    "keyPoints": coalesce(keyPoints, []),
    "sections": coalesce(sections, [])[] {
      _key, heading,
      "id": coalesce(anchor.current, _key),
      "blocks": coalesce(blocks, [])
    },
    "faq": coalesce(faq, []),
    resourcesHeading,
    "resources": coalesce(resources, []),
    contactHeading, contactText, closingNote,
    bannerLabel, bannerText, bannerTextShort, bannerCta,
    metaTitle, metaDescription
  }
`);

const BANNER_QUERY = defineQuery(`
  *[_id == "baricGuide"][0] { "draft": coalesce(draft, true), bannerLabel, bannerText, bannerTextShort, bannerCta }
`);

// Isti ritam osvežavanja kao blog: izmena u Studiju je na sajtu za najviše minut.
const fetchOptions = { next: { revalidate: 60 } };

export async function getBaricGuide(): Promise<BaricGuide | null> {
  return client.fetch<BaricGuide | null>(GUIDE_QUERY, {}, fetchOptions);
}

/** Podaci za traku na vrhu; null ako traka ne treba da se prikaže (ili Sanity nije dostupan). */
export async function getBaricBanner(): Promise<BaricBanner | null> {
  try {
    const banner = await client.fetch<BaricBanner | null>(BANNER_QUERY, {}, fetchOptions);
    if (!banner?.bannerText) return null;
    if (banner.draft && process.env.NODE_ENV === "production") return null;
    return banner;
  } catch {
    return null;
  }
}
