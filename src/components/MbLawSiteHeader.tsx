"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import MbLawLangSwitch from "@/components/MbLawLangSwitch";
import {
  PracticeAreasMobile,
  PracticeAreasTrigger,
  usePracticeAreasHover,
} from "@/components/MbLawPracticeAreasMenu";
import { setMobileMenuTop, useMobileMenu } from "@/components/useLockBodyScroll";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/dictionaries";
import { getNavItems, type NavKey } from "@/i18n/nav";

export default function MbLawSiteHeader({
  active,
  overlay = false,
  locale = defaultLocale,
}: {
  active?: NavKey;
  overlay?: boolean;
  locale?: Locale;
}) {
  const dict = getDictionary(locale);
  const navItems = getNavItems(dict, locale);
  const { menuOpen, setMenuOpen, menuId } = useMobileMenu();
  const areas = usePracticeAreasHover();
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setMobileMenuTop(panelRef.current, headerRef.current);
    setMenuOpen((v) => !v);
  };

  return (
    <header
      ref={headerRef}
      className={`relative z-40 w-full print:hidden ${
        menuOpen ? "bg-[#171512]" : overlay ? "" : "bg-[#1B1916]"
      }`}
    >
      <div className="relative z-40">
        <div
          className={`flex items-center justify-between px-6 md:px-[72px] ${
            overlay
              ? `py-6 md:pt-[30px] ${menuOpen ? "md:pb-6" : "md:pb-0"}`
              : "py-6 md:py-[30px]"
          } ${menuOpen ? "bg-[#171512]" : ""}`}
        >
        <Link
          href={navItems[0].href}
          aria-label="MB Law - Zajednička advokatska kancelarija Marković i Bogdanović, početna strana"
          className="flex items-center gap-2 no-underline sm:gap-3"
        >
          <div className="inline-flex w-11 flex-col items-stretch md:w-[63px]">
            <Image
              src="/mb/mb-logo.webp"
              alt="MB Law - Zajednička advokatska kancelarija Marković i Bogdanović"
              width={63}
              height={63}
              className="block h-11 w-full object-contain md:h-[63px]"
            />
            <div
              className="-mt-1 flex w-full justify-between text-[17.5px] font-bold uppercase leading-none text-[#EDE9E1] md:-mt-1.5 md:text-[21.5px]"
              style={{ fontFamily: "var(--font-mb-serif), Georgia, serif" }}
              aria-hidden="true"
            >
              <span>L</span>
              <span>A</span>
              <span>W</span>
            </div>
          </div>
          <span className="h-11 w-px shrink-0 bg-[#2A2723] md:h-14" />
          <div className="flex min-w-0 max-w-[128px] flex-col gap-0.5 sm:max-w-none">
            <span className="text-[10.5px] font-semibold leading-[1.15] tracking-[0.03em] text-[#EDE9E1] sm:text-[14px] sm:leading-[1.2] sm:tracking-[0.09em] md:text-[15px]">
              MARKOVIĆ I BOGDANOVIĆ
            </span>
            <span className="text-[7px] font-medium leading-[1.35] tracking-[0.06em] text-[#89837A] sm:text-[9px] sm:leading-normal sm:tracking-[0.21em]">
              ZAJEDNIČKA ADVOKATSKA KANCELARIJA
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-xs font-semibold tracking-[0.13em] sm:gap-6 lg:gap-9">
          <div className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => {
              const isActive = item.key === active;

              if (item.key === "practiceAreas") {
                return (
                  <PracticeAreasTrigger
                    key={item.key}
                    isActive={isActive}
                    open={areas.open}
                    onEnter={areas.onEnter}
                    onLeave={areas.onLeave}
                    locale={locale}
                  />
                );
              }

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`group relative inline-flex items-center gap-2 pb-1.5 no-underline transition-colors ${
                    isActive ? "text-[#F1EEE7]" : "text-[#C2BCB2] hover:text-[#C78B3E]"
                  }`}
                >
                  {isActive && <span className="h-1 w-1 bg-[#C78B3E]" />}
                  {item.label.toUpperCase()}
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C78B3E] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              );
            })}
          </div>

          <MbLawLangSwitch locale={locale} />

          <button
            type="button"
            aria-label={menuOpen ? dict.header.closeMenu : dict.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={toggleMenu}
            className="flex h-7 w-7 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span
              className={`h-px w-5 bg-[#F1EEE7] transition-transform duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-5 bg-[#F1EEE7] transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </div>

        {overlay && !menuOpen ? null : (
          <div className="h-px w-full bg-[#2A2723]" />
        )}
      </div>

      <div
        id={menuId}
        ref={panelRef}
        className={`fixed inset-x-0 bottom-0 top-[var(--mb-menu-top,0px)] z-30 flex flex-col bg-[#171512] px-6 pb-12 pt-36 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
        {...(!menuOpen ? { inert: true } : {})}
      >
        <nav className="flex min-h-0 flex-1 flex-col items-start gap-7 overflow-y-auto overscroll-contain">
        {navItems.map((item) => {
          if (item.key === "practiceAreas") {
            return (
              <PracticeAreasMobile
                key={item.key}
                isActive={item.key === active}
                menuOpen={menuOpen}
                onNavigate={() => setMenuOpen(false)}
                locale={locale}
              />
            );
          }

          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`text-2xl font-semibold tracking-wide no-underline ${
                item.key === active ? "text-[#F1EEE7]" : "text-[#C2BCB2]"
              }`}
              style={{ fontFamily: "var(--font-mb-serif), Georgia, serif" }}
            >
              {item.label}
            </Link>
          );
        })}
        </nav>
      </div>
    </header>
  );
}
