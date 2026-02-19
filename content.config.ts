import { defineContentConfig, defineCollection } from "@nuxt/content";
import { z } from "zod";
export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**/*.md",
    }),
    projects: defineCollection({
      type: "data",
      source: "**/projects.json",
      schema: z.object({
        projects: z.array(),
      }),
    }),
  },
});
