import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string().trim().min(1)).default([]),
    author: z.string().trim().min(1).default("OwlFoundry"),
    draft: z.boolean().default(false),
    starterPrompt: z.string().trim().min(1).optional(),
  }),
});

export const collections = { blog };
