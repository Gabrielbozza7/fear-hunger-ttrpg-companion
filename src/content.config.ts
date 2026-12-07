import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Outside links (itch, Discord, ...). Edited in src/data/links.yaml. */
const links = defineCollection({
  loader: file('src/data/links.yaml'),
  schema: z.object({
    label: z.string(),
    url: z.url(),
    note: z.string().optional(),
    lang: z.string().optional(),
  }),
});

/** Editable text for one-off pages (currently the home page). Files in src/content/pages/. */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    /** Shows a "placeholder text" notice until the real text is in. */
    placeholder: z.boolean().default(false),
  }),
});

/** Rules chapters. One Markdown file per chapter in src/content/rules/. */
const rules = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/rules' }),
  schema: z.object({
    /** Chapter name, shown as the page title and in the sidebar. */
    title: z.string(),
    /** Position in the chapter list: 1 comes first. */
    order: z.number(),
    /** One sentence about the chapter, shown on the rules index and in search results. */
    description: z.string().optional(),
    /** Shows a "placeholder text" notice until the real rules are in. */
    placeholder: z.boolean().default(false),
    /** Hidden from the live site while true. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { links, pages, rules };
