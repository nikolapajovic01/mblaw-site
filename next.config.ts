import type { NextConfig } from "next";

const retiredTranslations: [locale: "en" | "ru", slug: string][] = [
  ["en", "child-support-serbia"],
  ["ru", "alimenty-na-rebenka-v-serbii"],
  ["ru", "ekspropriatsiya-v-serbii"],
  ["ru", "shtraf-za-prevyshenie-skorosti-v-serbii"],
  ["en", "drink-driving-penalties-serbia"],
  ["ru", "shtrafy-za-alkogol-za-rulem-v-serbii"],
  ["en", "penalty-points-serbia-driving-licence"],
  ["ru", "shtrafnye-bally-v-serbii"],
  ["en", "car-accident-insurance-claim-serbia"],
  ["ru", "vozmeshchenie-ushcherba-po-strakhovke-v-serbii"],
  ["ru", "postanovlenie-o-pravonarushenii-v-serbii"],
  ["en", "consensual-divorce-serbia"],
  ["ru", "rastorzhenie-braka-po-soglasiyu-v-serbii"],
  ["en", "lifelong-maintenance-agreement-serbia"],
  ["ru", "dogovor-pozhiznennogo-soderzhaniya-v-serbii"],
  ["ru", "registratsiya-sobstvennosti-v-kadastre-serbii"],
  ["en", "statute-of-limitations-misdemeanours-serbia"],
  ["ru", "srok-davnosti-pravonarusheniy-v-serbii"],
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // Article images uploaded to Sanity.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async redirects() {
    return [
      // The section was renamed from Uvidi to Blog; old article links are indexed and shared.
      // The list pages get their own rules: an empty :path* leaves a trailing slash on
      // Vercel, which costs an extra redirect.
      {
        source: "/:locale(sr|en|ru)/uvidi",
        destination: "/:locale/blog",
        permanent: true,
      },
      {
        source: "/uvidi",
        destination: "/sr/blog",
        permanent: true,
      },
      {
        source: "/:locale(sr|en|ru)/uvidi/:path*",
        destination: "/:locale/blog/:path*",
        permanent: true,
      },
      {
        source: "/uvidi/:path*",
        destination: "/sr/blog/:path*",
        permanent: true,
      },
      {
        source: "/oblasti-rada/poslovanje-i-kompanije",
        destination: "/oblasti-rada/korporativno-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/privredno-pravo",
        destination: "/oblasti-rada/korporativno-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/sporovi-naplata-i-restrukturiranje",
        destination: "/oblasti-rada/ostale-oblasti-rada",
        permanent: true,
      },
      {
        source: "/oblasti-rada/strani-klijenti-i-ulaganja",
        destination: "/oblasti-rada/prava-stranaca",
        permanent: true,
      },
      {
        source: "/oblasti-rada/privatni-klijenti",
        destination: "/oblasti-rada/gradjansko-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/nekretnine",
        destination: "/oblasti-rada/nepokretnosti",
        permanent: true,
      },
      {
        source: "/oblasti-rada/nekretnine-i-gradjevinarstvo",
        destination: "/oblasti-rada/nepokretnosti",
        permanent: true,
      },
      {
        source: "/oblasti-rada/ozakonjenje-i-upis-nepokretnosti",
        destination: "/oblasti-rada/nepokretnosti",
        permanent: true,
      },
      {
        source: "/oblasti-rada/kazneno-pravo",
        destination: "/oblasti-rada/krivicno-i-prekrsajno-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/porodicno-pravo",
        destination: "/oblasti-rada/gradjansko-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/nasledno-pravo",
        destination: "/oblasti-rada/gradjansko-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/resavanje-sporova-i-arbitraza",
        destination: "/oblasti-rada/gradjansko-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/javne-nabavke-koncesije-i-jpp",
        destination: "/oblasti-rada/nepokretnosti",
        permanent: true,
      },
      {
        source: "/oblasti-rada/stecaj-i-restrukturiranje",
        destination: "/oblasti-rada/korporativno-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/bankarsko-i-finansijsko-pravo",
        destination: "/oblasti-rada/korporativno-pravo",
        permanent: true,
      },
      {
        source: "/oblasti-rada/medicinsko-pravo",
        destination: "/oblasti-rada/ostale-oblasti-rada",
        permanent: true,
      },
      // Translations of domestic topics (traffic, family, misdemeanours) taken down in
      // December 2026: foreign readers did not search for them, and they slowed indexing.
      // The documents remain as drafts in Sanity; their old links go to that language's blog.
      ...retiredTranslations.map(([locale, slug]) => ({
        source: `/${locale}/blog/${slug}`,
        destination: `/${locale}/blog`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
