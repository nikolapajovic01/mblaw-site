"use client";

// Sanity Studio, mounted at /studio (src/app/studio/[[...tool]]/page.tsx).
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  title: "MB Law",
  projectId,
  dataset,
  schema: {
    ...schema,
    // Vodič se ne pravi ručno ("+ Create"): postoji tačno jedan.
    templates: (templates) => templates.filter((t) => t.schemaType !== "baricGuide"),
  },
  plugins: [
    structureTool({
      // "Vodič: Barič" je jedan jedini dokument: otvara se direktno, bez liste.
      structure: (S) =>
        S.list()
          .title("Sadržaj")
          .items([
            S.listItem()
              .title("Vodič: Barič")
              .id("baricGuide")
              .child(S.document().schemaType("baricGuide").documentId("baricGuide").title("Vodič: Barič")),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => item.getId() !== "baricGuide"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion })],
});
