"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/dictionaries";
import { getLegalHref } from "@/i18n/nav";
import { OPEN_CONSENT_EVENT, getConsent, setConsent } from "./consent";

const button =
  "inline-flex min-h-[44px] flex-1 items-center justify-center border border-[#4A453E] bg-transparent px-4 text-[11.5px] font-semibold tracking-[0.14em] text-[#F1EEE7] transition-colors hover:border-[#C78B3E] hover:text-[#C78B3E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C78B3E]";

export default function ConsentBanner({ locale = defaultLocale }: { locale?: Locale }) {
  const dict = getDictionary(locale).consent;
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [reopened, setReopened] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const stored = getConsent();
    if (!stored) {
      // Client-only: the cookie is not known during prerendering.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true);
    }

    const onOpen = () => {
      const current = getConsent();
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setReopened(Boolean(current));
      setSettings(true);
      setOpen(true);
      requestAnimationFrame(() => panelRef.current?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setSettings(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }, []);

  const choose = (choice: { analytics: boolean; marketing: boolean }) => {
    setConsent(choice);
    close();
  };

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "Escape" && reopened) close();
      }}
      className="fixed inset-x-3 bottom-3 z-40 max-h-[calc(100dvh-1.5rem)] overflow-y-auto border border-[#2A2723] bg-[#171512] p-5 text-[#D5CFC6] shadow-[0_18px_40px_rgba(0,0,0,0.45)] outline-none sm:inset-x-auto sm:left-5 sm:bottom-5 sm:w-[440px] sm:p-6 print:hidden"
    >
      <p
        id={titleId}
        className="text-[20px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#F1EEE7]"
        style={{ fontFamily: "var(--font-mb-serif), Georgia, serif" }}
      >
        {dict.title}
      </p>
      <p id={bodyId} className="mt-3 text-[14px] leading-[1.6] text-[#ACA69D]">
        {dict.body}{" "}
        <Link
          href={`${getLegalHref("privacy", locale)}#kolacici`}
          className="text-[#F1EEE7] underline decoration-[#C78B3E]/50 underline-offset-4 transition-colors hover:text-[#C78B3E]"
        >
          {dict.learnMore}
        </Link>
      </p>

      {settings ? (
        <fieldset className="mt-5 border-t border-[#2A2723] pt-4">
          <legend className="sr-only">{dict.settings}</legend>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <input
                id="consent-necessary"
                type="checkbox"
                checked
                disabled
                className="mt-1 h-4 w-4 shrink-0 accent-[#C78B3E]"
              />
              <label htmlFor="consent-necessary" className="text-[13.5px] leading-[1.55]">
                <span className="block font-semibold text-[#F1EEE7]">
                  {dict.necessary} <span className="font-normal text-[#8C877D]">({dict.alwaysOn})</span>
                </span>
                {dict.necessaryDesc}
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                id="consent-analytics"
                type="checkbox"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#C78B3E]"
              />
              <label htmlFor="consent-analytics" className="cursor-pointer text-[13.5px] leading-[1.55]">
                <span className="block font-semibold text-[#F1EEE7]">{dict.analytics}</span>
                {dict.analyticsDesc}
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                id="consent-marketing"
                type="checkbox"
                checked={marketing}
                onChange={(event) => setMarketing(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#C78B3E]"
              />
              <label htmlFor="consent-marketing" className="cursor-pointer text-[13.5px] leading-[1.55]">
                <span className="block font-semibold text-[#F1EEE7]">{dict.marketing}</span>
                {dict.marketingDesc}
              </label>
            </li>
          </ul>
        </fieldset>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className={button} onClick={() => choose({ analytics: true, marketing: true })}>
          {dict.acceptAll}
        </button>
        <button type="button" className={button} onClick={() => choose({ analytics: false, marketing: false })}>
          {dict.reject}
        </button>
        {settings ? (
          <button type="button" className={button} onClick={() => choose({ analytics, marketing })}>
            {dict.save}
          </button>
        ) : (
          <button
            type="button"
            className={button}
            aria-expanded={false}
            onClick={() => {
              const current = getConsent();
              setAnalytics(current?.analytics ?? false);
              setMarketing(current?.marketing ?? false);
              setSettings(true);
            }}
          >
            {dict.settings}
          </button>
        )}
      </div>
    </div>
  );
}
