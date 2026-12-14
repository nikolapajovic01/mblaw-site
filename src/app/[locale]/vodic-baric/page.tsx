import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import MbLawSiteHeader from "@/components/MbLawSiteHeader";
import MbLawFooter from "@/components/MbLawFooter";
import { intlTags, htmlLang } from "@/i18n/config";
import { getNavHref } from "@/i18n/nav";
import MbLawGuideToc from "@/components/MbLawGuideToc";
import { BARIC_GUIDE_PATH, getBaricGuide, type BaricGuide, type GuideBlock } from "@/data/baric-guide";
import {
  FIRM,
  ORGANIZATION_ID,
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbJsonLd,
  jsonLdString,
  localePath,
  pageMetadata,
} from "@/lib/seo";

// Vodič postoji samo na srpskom.
const LOCALE = "sr" as const;

const serif = { fontFamily: "var(--font-mb-serif), Georgia, serif" };

export const revalidate = 60;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/vodic-baric">): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== LOCALE) notFound();
  const guide = await getBaricGuide();
  if (!guide) notFound();
  const base = pageMetadata({
    locale: LOCALE,
    path: BARIC_GUIDE_PATH,
    title: guide.metaTitle,
    description: guide.metaDescription,
  });
  return {
    ...base,
    alternates: { canonical: localePath(LOCALE, BARIC_GUIDE_PATH) },
    ...(guide.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

function buildJsonLd(guide: BaricGuide) {
  const url = absoluteUrl(localePath(LOCALE, BARIC_GUIDE_PATH));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: guide.metaTitle,
        description: guide.metaDescription,
        inLanguage: htmlLang[LOCALE],
        dateModified: guide.updated,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      breadcrumbJsonLd([
        { name: "Početna", path: localePath(LOCALE) },
        { name: guide.metaTitle, path: localePath(LOCALE, BARIC_GUIDE_PATH) },
      ]),
    ],
  };
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat(intlTags[LOCALE], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

const sectionNumber = (n: number) => String(n).padStart(2, "0");

function SectionHeading({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-[#C9C0AF] pb-4">
      <span className="text-[15px] font-semibold tabular-nums tracking-[0.08em] text-[#C78B3E]" style={serif}>
        {sectionNumber(n)}
      </span>
      <h2
        className="text-[26px] font-bold leading-[1.2] tracking-[-0.018em] text-[#171512] md:text-[32px]"
        style={serif}
      >
        {children}
      </h2>
    </div>
  );
}

function Block({ block, draft }: { block: GuideBlock; draft: boolean }) {
  switch (block._type) {
    case "guideChecklist":
      return (
        <ul className="grid gap-px overflow-hidden border border-[#D6CEBF] bg-[#D6CEBF]">
          {block.items.map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-4 break-inside-avoid bg-[#F4F1EB] px-5 py-4 md:px-6">
              <span
                aria-hidden="true"
                className="mt-[5px] flex h-[15px] w-[15px] shrink-0 items-center justify-center border border-[#C78B3E]"
              >
                <span className="h-[7px] w-[7px] bg-[#C78B3E]" />
              </span>
              <span className="text-[16px] leading-[1.6]">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "guideList":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item.slice(0, 40)} className="relative pl-6">
              <span className="absolute left-0 top-[0.72em] h-1 w-1 bg-[#C78B3E]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "guideCards":
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {block.items.map((card, i) => (
            <div key={card._key} className="flex break-inside-avoid flex-col border-t-2 border-[#C78B3E] bg-[#F4F1EB] p-6">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#A39B8E]">
                {sectionNumber(i + 1)}
              </span>
              <h3 className="mt-3 text-[19px] font-bold leading-[1.25] text-[#171512]" style={serif}>
                {card.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4A443C]">{card.text}</p>
            </div>
          ))}
        </div>
      );
    case "guideStats":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((stat) => (
            <div key={stat._key} className="mb-guide-dark break-inside-avoid bg-[#1B1916] px-7 py-7">
              <span className="block text-[38px] font-bold leading-none tracking-[-0.02em] text-[#EDE9E1] md:text-[44px]" style={serif}>
                {stat.value}
              </span>
              <span className="mt-3 block text-[14px] leading-[1.5] text-[#A9A296]">{stat.label}</span>
            </div>
          ))}
        </div>
      );
    case "guideNote":
      return (
        <div className="border-l-[3px] border-[#C78B3E] bg-[#E6DFD2] px-6 py-5">
          {block.title ? (
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#8A5F27] uppercase">
              {block.title}
            </span>
          ) : null}
          <p className="mt-2 text-[16px] leading-[1.65] text-[#2A2723]">{block.text}</p>
        </div>
      );
    case "guideTodo":
      return draft ? (
        <p className="border border-dashed border-[#C78B3E] px-5 py-3 text-[14px] text-[#8A5F27]">
          [{block.text}]
        </p>
      ) : null;
    case "guideParagraph":
      return <p className="mb-prose">{block.text}</p>;
    default:
      return null;
  }
}

export default async function BaricGuidePage({ params }: PageProps<"/[locale]/vodic-baric">) {
  const { locale } = await params;
  if (locale !== LOCALE) notFound();
  const guide = await getBaricGuide();
  if (!guide) notFound();

  const toc = [
    ...guide.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: "cesta-pitanja", label: "Česta pitanja" },
    { id: "vazni-brojevi", label: guide.resourcesHeading },
  ];
  const faqNumber = guide.sections.length + 1;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildJsonLd(guide)) }} />
      <MbLawSiteHeader locale={LOCALE} />

      <main className="mb-guide w-full bg-[#EDE9E1]">
        {guide.draft ? (
          <div className="bg-[#C78B3E] px-6 py-2 text-center text-[11.5px] font-semibold tracking-[0.16em] text-[#171512] uppercase md:px-[72px]">
            Nacrt za pregled: tekst nije konačan i stranica nije indeksirana
          </div>
        ) : null}

        {/* Uvod */}
        <section className="mb-guide-dark mb-guide-hero relative overflow-hidden bg-[#1B1916] px-6 pb-16 pt-12 md:px-[72px] md:pb-24 md:pt-16">
          <div
            aria-hidden="true"
            className="print:hidden pointer-events-none absolute -right-24 top-0 h-full w-[46%] bg-[radial-gradient(ellipse_at_center,rgba(160,32,32,0.22),transparent_65%)]"
          />
          <span aria-hidden="true" className="print:hidden absolute inset-x-0 top-0 h-[3px] bg-[#7F1D1D]" />
          <div className="relative mb-section-shell">
          <nav aria-label="Putanja" className="print:hidden relative text-[12px] tracking-[0.08em] text-[#89837A]">
            <Link href={getNavHref("home", LOCALE)} className="no-underline hover:text-[#C78B3E]">
              Početna
            </Link>
            <span className="mx-2.5 text-[#4A453E]">/</span>
            <span className="text-[#C2BCB2]">Vodič za Barič</span>
          </nav>

          <div className="relative mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-end lg:gap-20">
            <div>
              <span className="inline-flex items-center gap-2.5 bg-[#7F1D1D] px-3 py-1.5 text-[11px] leading-none font-semibold tracking-[0.24em] text-white uppercase print:bg-transparent print:p-0 print:text-[#7F1D1D]">
                <span aria-hidden="true" className="relative flex size-1.5 print:hidden">
                  <span className="absolute inline-flex size-full rounded-full bg-white opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-white" />
                </span>
                {guide.eyebrow}
              </span>
              <h1
                className="mt-6 text-[44px] font-bold leading-[1.02] tracking-[-0.025em] text-[#EDE9E1] sm:text-[60px] md:text-[76px]"
                style={serif}
              >
                {guide.title}
                <span className="sr-only">: </span>
                <span className="mt-3 block text-[26px] font-normal leading-[1.15] tracking-[-0.01em] text-[#C2BCB2] sm:text-[32px] md:text-[38px]">
                  {guide.subtitle}
                </span>
              </h1>
              <p lang={intlTags[LOCALE]} className="mt-8 max-w-[58ch] text-[17px] leading-[1.75] text-[#C2BCB2] md:text-[18.5px]">
                {guide.lead}
              </p>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#2A2723] pt-6 text-[13px]">
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Ažurirano</dt>
                  <dd className="mt-1.5 text-[#EDE9E1]">
                    <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
                  </dd>
                </div>
                {guide.guideKind ? (
                  <div>
                    <dt className="text-[10.5px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Vrsta</dt>
                    <dd className="mt-1.5 text-[#EDE9E1]">{guide.guideKind}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[10.5px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Trajanje</dt>
                  <dd className="mt-1.5 text-[#EDE9E1]">{guide.readingTime}</dd>
                </div>
              </dl>
            </div>

            <aside className="mb-guide-keypoints break-inside-avoid border border-t-[3px] border-[#38332C] border-t-[#B42323] bg-[#211E1A] p-7 md:p-8">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C78B3E] uppercase">
                Najvažnije sada
              </span>
              <ol className="mt-6 space-y-5">
                {guide.keyPoints.map((point, i) => (
                  <li key={point} className="flex gap-4">
                    <span className="text-[22px] font-bold leading-none text-[#C78B3E]" style={serif}>
                      {i + 1}
                    </span>
                    <span className="text-[15.5px] leading-[1.5] text-[#E2DDD3]">{point}</span>
                  </li>
                ))}
              </ol>
              <a
                href={`#${guide.sections[0].id}`}
                className="print:hidden mt-8 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-[#EDE9E1] uppercase no-underline hover:text-[#C78B3E]"
              >
                Prvi koraci <span aria-hidden="true">↓</span>
              </a>
            </aside>
          </div>
          </div>
        </section>

        {/* Sadržaj */}
        <div className="px-6 py-16 md:px-[72px] md:py-24 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[250px_minmax(0,1fr)_300px] xl:gap-20 print:block print:px-10 print:py-10">
          <div className="mb-14 hidden lg:mb-0 lg:block print:hidden">
            <div className="lg:sticky lg:top-10">
              <MbLawGuideToc items={toc} label="Sadržaj" />
              {guide.disclaimer ? (
                <p className="mt-10 border-t border-[#C9C0AF] pt-6 text-[12.5px] leading-[1.6] text-[#6B6459]">
                  {guide.disclaimer}
                </p>
              ) : null}
            </div>
          </div>

          <article lang={intlTags[LOCALE]} className="flex flex-col gap-20 md:gap-24">
            {guide.sections.map((section, index) => (
              <section key={section._key} id={section.id} className="scroll-mt-10">
                <SectionHeading n={index + 1}>{section.heading}</SectionHeading>
                <div className="mt-7 space-y-6 text-[16.5px] leading-[1.75] text-[#2A2723] md:text-[17.5px]">
                  {section.blocks.map((block) => (
                    <Block key={block._key} block={block} draft={guide.draft} />
                  ))}
                </div>
              </section>
            ))}

            <section id="cesta-pitanja" className="scroll-mt-10">
              <SectionHeading n={faqNumber}>Česta pitanja</SectionHeading>
              <div className="mt-4 print:hidden">
                {guide.faq.map((item) => (
                  <details key={item._key} className="group border-b border-[#C9C0AF]">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                      <span className="text-[18px] font-semibold leading-[1.4] text-[#171512] md:text-[19px]" style={serif}>
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[#C9C0AF] text-[16px] leading-none text-[#C78B3E] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-7 pr-12 text-[16.5px] leading-[1.75] text-[#4A443C]">{item.a}</p>
                  </details>
                ))}
              </div>
              {/* Štampa i PDF: odgovori su otvoreni. */}
              <dl className="mt-4 hidden print:block">
                {guide.faq.map((item) => (
                  <div key={item._key} className="break-inside-avoid border-b border-[#C9C0AF] py-4">
                    <dt className="text-[17px] font-semibold text-[#171512]" style={serif}>{item.q}</dt>
                    <dd className="mt-2 text-[15px] leading-[1.65] text-[#4A443C]">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="vazni-brojevi" className="scroll-mt-10">
              <SectionHeading n={faqNumber + 1}>{guide.resourcesHeading}</SectionHeading>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {guide.resources.map((item) => (
                  <li key={item._key} className="flex items-center justify-between gap-6 bg-[#F4F1EB] px-6 py-5">
                    <span className="text-[15px] leading-[1.4] text-[#4A443C]">{item.label}</span>
                    {item.value ? (
                      <a
                        href={`tel:${item.value}`}
                        className="text-[30px] font-bold leading-none text-[#171512] no-underline hover:text-[#C78B3E]"
                        style={serif}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="shrink-0 text-[12px] font-semibold tracking-[0.14em] text-[#A39B8E] uppercase">
                        Uskoro
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {guide.disclaimer ? (
              <p className="text-[13px] leading-[1.6] text-[#6B6459] lg:hidden print:block">{guide.disclaimer}</p>
            ) : null}
          </article>

          <aside className="hidden xl:block print:hidden">
            <div className="sticky top-10 bg-[#1B1916] p-7">
              <span className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.24em] text-[#C78B3E] uppercase">
                <span className="h-px w-6 bg-[#C78B3E]" aria-hidden="true" />
                {guide.contactHeading}
              </span>
              <p className="mt-4 text-[18px] leading-[1.4] text-[#EDE9E1]" style={serif}>
                {guide.contactText}
              </p>
              <div className="mt-6 flex flex-col gap-4 border-t border-[#2A2723] pt-5">
                <a href={`tel:${FIRM.phone}`} className="text-[#EDE9E1] no-underline hover:text-[#C78B3E]">
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Telefon</span>
                  <span className="mt-1 block text-[17px]" style={serif}>
                    {FIRM.phone.replace(/^\+381(\d{2})(\d{3})(\d+)$/, "0$1 $2 $3")}
                  </span>
                </a>
                <a href={`mailto:${FIRM.email}`} className="text-[#EDE9E1] no-underline hover:text-[#C78B3E]">
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Email</span>
                  <span className="mt-1 block text-[17px]" style={serif}>{FIRM.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Kontakt */}
        <section className="mb-guide-dark mb-guide-contact break-inside-avoid bg-[#1B1916] px-6 py-16 md:px-[72px] md:py-20">
          <div className="mb-section-shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[56ch]">
              <span className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#C78B3E] uppercase">
                <span className="h-px w-8 bg-[#C78B3E]" aria-hidden="true" />
                {guide.contactHeading}
              </span>
              <p className="mt-5 text-[24px] leading-[1.35] text-[#EDE9E1] md:text-[30px]" style={serif}>
                {guide.contactText}
              </p>
            </div>
            <div className="flex flex-col gap-3 text-[15px] sm:flex-row sm:gap-10">
              <a href={`tel:${FIRM.phone}`} className="text-[#EDE9E1] no-underline hover:text-[#C78B3E]">
                <span className="block text-[10.5px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Telefon</span>
                <span className="mt-1.5 block text-[18px]" style={serif}>
                  {FIRM.phone.replace(/^\+381(\d{2})(\d{3})(\d+)$/, "0$1 $2 $3")}
                </span>
              </a>
              <a href={`mailto:${FIRM.email}`} className="text-[#EDE9E1] no-underline hover:text-[#C78B3E]">
                <span className="block text-[10.5px] font-semibold tracking-[0.2em] text-[#6E685F] uppercase">Email</span>
                <span className="mt-1.5 block text-[18px]" style={serif}>{FIRM.email}</span>
              </a>
            </div>
          </div>
          {guide.closingNote ? (
            <p className="mb-section-shell mt-14 border-t border-[#2A2723] pt-8 text-center text-[15px] leading-[1.7] text-[#A39B8E] italic md:text-[16px] print:mt-8 print:not-italic">
              {guide.closingNote}
            </p>
          ) : null}
        </section>
      </main>

      <MbLawFooter locale={LOCALE} />
    </>
  );
}
