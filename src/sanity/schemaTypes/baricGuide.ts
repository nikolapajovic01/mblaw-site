import { defineArrayMember, defineField, defineType } from "sanity";

// Pravni vodič za pogođene eksplozijom u Bariču, prikazan na /sr/vodic-baric.
// Jedan jedini dokument (ID "baricGuide"), otvara se iz Studija kao "Vodič: Barič".
// Dok je "Nacrt" uključen: stranica nije indeksirana, nosi oznaku nacrta,
// a traka na vrhu sajta se ne prikazuje na produkciji.

const textItems = (title: string) =>
  defineField({
    name: "items",
    title,
    type: "array",
    of: [defineArrayMember({ type: "text", rows: 2 })],
    validation: (rule) => rule.min(1),
  });

const paragraph = defineArrayMember({
  name: "guideParagraph",
  title: "Pasus",
  type: "object",
  fields: [defineField({ name: "text", title: "Tekst", type: "text", rows: 5 })],
  preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Pasus" }) },
});

const checklist = defineArrayMember({
  name: "guideChecklist",
  title: "Kontrolna lista",
  type: "object",
  fields: [textItems("Stavke")],
  preview: {
    select: { first: "items.0" },
    prepare: ({ first }) => ({ title: first, subtitle: "Kontrolna lista" }),
  },
});

const list = defineArrayMember({
  name: "guideList",
  title: "Lista",
  type: "object",
  fields: [textItems("Stavke")],
  preview: { select: { first: "items.0" }, prepare: ({ first }) => ({ title: first, subtitle: "Lista" }) },
});

const note = defineArrayMember({
  name: "guideNote",
  title: "Istaknuta napomena",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Naslov napomene", type: "string" }),
    defineField({ name: "text", title: "Tekst", type: "text", rows: 4 }),
  ],
  preview: {
    select: { title: "title", text: "text" },
    prepare: ({ title, text }) => ({ title: title || text, subtitle: "Napomena" }),
  },
});

const cards = defineArrayMember({
  name: "guideCards",
  title: "Kartice",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Kartice",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "card",
          fields: [
            defineField({ name: "title", title: "Naslov", type: "string" }),
            defineField({ name: "text", title: "Tekst", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { a: "items.0.title", b: "items.1.title", c: "items.2.title" },
    prepare: ({ a, b, c }) => ({ title: [a, b, c].filter(Boolean).join(", "), subtitle: "Kartice" }),
  },
});

const stats = defineArrayMember({
  name: "guideStats",
  title: "Istaknuti brojevi",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Brojevi",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "value", title: "Vrednost (npr. 3 godine)", type: "string" }),
            defineField({ name: "label", title: "Opis", type: "string" }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { a: "items.0.value", b: "items.1.value" },
    prepare: ({ a, b }) => ({ title: [a, b].filter(Boolean).join(" / "), subtitle: "Istaknuti brojevi" }),
  },
});

const todo = defineArrayMember({
  name: "guideTodo",
  title: "Za dopunu (vidi se samo u nacrtu)",
  type: "object",
  fields: [defineField({ name: "text", title: "Šta treba dopuniti", type: "text", rows: 2 })],
  preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Za dopunu" }) },
});

export const baricGuide = defineType({
  name: "baricGuide",
  title: "Vodič: Barič",
  type: "document",
  groups: [
    { name: "main", title: "Osnovno", default: true },
    { name: "content", title: "Sadržaj" },
    { name: "extra", title: "Pitanja i kontakt" },
    { name: "seo", title: "Traka i SEO" },
  ],
  fields: [
    defineField({
      name: "draft",
      title: "Nacrt",
      description:
        "Uključeno: stranica nije indeksirana, ima oznaku 'Nacrt', traka na vrhu sajta se ne prikazuje. Isključite tek kada advokati odobre tekst.",
      type: "boolean",
      initialValue: true,
      group: "main",
    }),
    defineField({
      name: "updated",
      title: "Poslednje ažurirano",
      type: "date",
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "eyebrow", title: "Natpis iznad naslova", type: "string", group: "main" }),
    defineField({ name: "title", title: "Naslov (veliki)", type: "string", group: "main" }),
    defineField({ name: "subtitle", title: "Podnaslov", type: "string", group: "main" }),
    defineField({ name: "lead", title: "Uvodni tekst", type: "text", rows: 4, group: "main" }),
    defineField({ name: "readingTime", title: "Vreme čitanja", type: "string", group: "main" }),
    defineField({
      name: "keyPoints",
      title: "Najvažnije sada",
      description: "Kratke stavke u kartici u zaglavlju. Najbolje 3 do 5.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      group: "main",
    }),
    defineField({ name: "guideKind", title: "Vrsta vodiča", description: "Prikazuje se u zaglavlju, npr. Informativno.", type: "string", group: "main" }),
    defineField({ name: "disclaimer", title: "Napomena o informativnom karakteru", description: "Ako je prazno, ne prikazuje se.", type: "text", rows: 3, group: "main" }),

    defineField({
      name: "sections",
      title: "Odeljci",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "guideSection",
          title: "Odeljak",
          fields: [
            defineField({ name: "heading", title: "Naslov odeljka", type: "string" }),
            defineField({
              name: "anchor",
              title: "Sidro (deo linka)",
              description: "Npr. prvi-koraci. Koristi se za link #prvi-koraci.",
              type: "slug",
              options: { source: (_doc, ctx) => (ctx.parent as { heading?: string })?.heading ?? "" },
            }),
            defineField({
              name: "blocks",
              title: "Sadržaj odeljka",
              type: "array",
              of: [paragraph, checklist, list, note, cards, stats, todo],
            }),
          ],
          preview: { select: { title: "heading" } },
        }),
      ],
    }),

    defineField({
      name: "faq",
      title: "Česta pitanja",
      type: "array",
      group: "extra",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({ name: "q", title: "Pitanje", type: "string" }),
            defineField({ name: "a", title: "Odgovor", type: "text", rows: 4 }),
          ],
          preview: { select: { title: "q" } },
        }),
      ],
    }),
    defineField({ name: "resourcesHeading", title: "Naslov za važne brojeve", type: "string", group: "extra" }),
    defineField({
      name: "resources",
      title: "Važni brojevi",
      description: "Bez broja se prikazuje 'Uskoro'.",
      type: "array",
      group: "extra",
      of: [
        defineArrayMember({
          type: "object",
          name: "resource",
          fields: [
            defineField({ name: "label", title: "Naziv", type: "string" }),
            defineField({ name: "value", title: "Broj", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({ name: "contactHeading", title: "Kontakt: natpis", type: "string", group: "extra" }),
    defineField({ name: "contactText", title: "Kontakt: tekst", type: "text", rows: 3, group: "extra" }),
    defineField({ name: "closingNote", title: "Završna poruka", description: "Kratka poruka ispod kontakta, npr. izraz saosećanja.", type: "text", rows: 3, group: "extra" }),

    defineField({ name: "bannerLabel", title: "Traka: oznaka", type: "string", group: "seo" }),
    defineField({ name: "bannerText", title: "Traka: tekst", type: "string", group: "seo" }),
    defineField({
      name: "bannerTextShort",
      title: "Traka: kratak tekst za mobilni",
      description: "Do oko 32 znaka, da stane u jedan red na telefonu. Ako je prazno, koristi se obični tekst.",
      type: "string",
      validation: (rule) => rule.max(40),
      group: "seo",
    }),
    defineField({ name: "bannerCta", title: "Traka: dugme", type: "string", group: "seo" }),
    defineField({ name: "metaTitle", title: "SEO naslov", type: "string", group: "seo" }),
    defineField({
      name: "metaDescription",
      title: "SEO opis",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(170),
    }),
  ],
  preview: {
    select: { draft: "draft", updated: "updated" },
    prepare: ({ draft, updated }) => ({
      title: "Vodič: Barič",
      subtitle: `${draft ? "Nacrt" : "Objavljeno"} · ažurirano ${updated ?? ""}`,
    }),
  },
});
