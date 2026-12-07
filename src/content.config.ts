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

export const collections = { links, pages };
