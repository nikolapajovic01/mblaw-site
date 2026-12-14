"use client";

import { useEffect, useState } from "react";

/** Sticky table of contents that highlights the section currently being read. */
export default function MbLawGuideToc({
  items,
  label,
}: {
  items: { id: string; label: string }[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <span className="block text-[10.5px] font-semibold tracking-[0.26em] text-[#6B6459] uppercase">
        {label}
      </span>
      <ol className="mt-5 border-l border-[#C9C0AF]">
        {items.map((item, index) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px flex gap-3 border-l-2 py-2 pl-4 pr-2 text-[14px] leading-[1.4] no-underline transition-colors ${
                  isActive
                    ? "border-[#C78B3E] font-semibold text-[#171512]"
                    : "border-transparent text-[#5E574D] hover:text-[#171512]"
                }`}
              >
                <span
                  className={`w-5 shrink-0 text-[11.5px] font-semibold tabular-nums ${
                    isActive ? "text-[#C78B3E]" : "text-[#A39B8E]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
