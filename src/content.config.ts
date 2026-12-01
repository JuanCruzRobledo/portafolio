import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/projects",
    // Use the full relative path (without extension) as the id so files in
    // different language folders with the same filename don't collide.
    generateId: ({ entry }) => entry.replace(/\.[^.]+$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    lang: z.enum(["es", "en"]),
    year: z.number().int(),
    role: z.string(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    links: z
      .object({
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
        case: z.string().url().optional(),
        site: z.string().url().optional(),
        guide: z.string().url().optional(),
      })
      .optional(),
    facts: z
      .array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() }))
      .default([]),
    cover: z.string().optional(),
    videos: z
      .array(
        z.object({
          src: z.string(),
          poster: z.string().optional(),
          label: z.string().optional(),
        })
      )
      .optional(),
    ogImage: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const talks = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/talks",
    generateId: ({ entry }) => entry.replace(/\.[^.]+$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    lang: z.enum(["es", "en"]),
    audience: z.string(),
    year: z.number().int(),
    duration: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    deckUrl: z.string(),
    deckType: z.enum(["internal", "external"]).default("internal"),
    repo: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { projects, talks };
