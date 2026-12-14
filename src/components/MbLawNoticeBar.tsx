"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import { BARIC_GUIDE_PATH, type BaricBanner } from "@/data/baric-guide";

/**
 * Privremena traka na vrhu sajta koja vodi na vodič za Barič. Tekst dolazi iz
 * Sanity-ja ("Vodič: Barič"); layout je prikazuje samo na srpskom i, dok je vodič
 * nacrt, samo lokalno. Na samoj stranici vodiča se ne prikazuje.
 */
export default function MbLawNoticeBar({ locale, banner }: { locale: Locale; banner: BaricBanner }) {
  const pathname = usePathname();
  if (stripLocale(pathname ?? "") === BARIC_GUIDE_PATH) return null;

  return (
    <div className="relative w-full bg-[#7F1D1D] print:hidden">
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-black/25" />
      <Link
        href={`/${locale}${BARIC_GUIDE_PATH}`}
        className="group flex items-center justify-center gap-2.5 px-3 py-3 min-[375px]:px-4 no-underline transition-colors hover:bg-[#6E1818] sm:gap-4 md:py-3.5"
      >
        {banner.bannerLabel ? (
          <span className="inline-flex shrink-0 items-center gap-2 bg-white px-2 py-[3px] text-[10px] leading-none font-bold tracking-[0.24em] text-[#7F1D1D] uppercase md:text-[10.5px]">
            <span aria-hidden="true" className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-[#C62828] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#C62828]" />
            </span>
            {banner.bannerLabel}
          </span>
        ) : null}
        <span
          className="min-w-0 truncate text-[13px] leading-[1.35] text-white min-[375px]:text-[14px] md:text-[15.5px]"
          style={{ fontFamily: "var(--font-mb-serif), Georgia, serif" }}
        >
          {banner.bannerTextShort ? (
            <>
              <span className="sm:hidden">{banner.bannerTextShort}</span>
              <span className="hidden sm:inline">{banner.bannerText}</span>
            </>
          ) : (
            banner.bannerText
          )}
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 border-b border-white/40 pb-px text-[10.5px] font-semibold tracking-[0.18em] text-white uppercase transition-colors group-hover:border-white sm:inline-flex">
          {banner.bannerCta || "Pročitajte"}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-white sm:hidden">
          →
        </span>
      </Link>
    </div>
  );
}
