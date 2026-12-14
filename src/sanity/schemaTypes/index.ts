import type { SchemaTypeDefinition } from "sanity";
import { baricGuide } from "./baricGuide";
import { blogPost } from "./blogPost";
import { ctable } from "./ctable";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blogPost, ctable, baricGuide],
};
