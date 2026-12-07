import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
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

export const collections = { links };
