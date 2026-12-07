import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { yamlFile } from './lib/yaml-loader';

const position = z.number();

/** Outside links (itch, Discord, ...). Edited in src/data/links.yaml. */
const links = defineCollection({
  loader: yamlFile('src/data/links.yaml'),
  schema: z.object({
    position,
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
    /** Short summary for search engines and link previews. */
    description: z.string().optional(),
    /** Shows a "placeholder text" notice until the real text is in. */
    placeholder: z.boolean().default(false),
    /** Home page only: file name of the cover picture in src/assets/gallery/. */
    cover: z.string().optional(),
    /** Home page only: a short description of the cover picture. */
    coverAlt: z.string().optional(),
    /** Other pages: show a link to the page in the main menu. */
    menu: z.boolean().default(false),
    /** Other pages: position in the main menu, after the built-in pages. 1 comes first. */
    menuOrder: z.number().default(100),
  }),
});

/** Cards on the Downloads page. Edited in src/data/downloads.yaml. */
const downloads = defineCollection({
  loader: yamlFile('src/data/downloads.yaml'),
  schema: z.object({
    position,
    title: z.string(),
    kind: z.string(),
    description: z.string(),
    format: z.string().optional(),
    size: z.string().optional(),
    /** Where the button goes. Defaults to the itch.io page from links.yaml. */
    url: z.url().optional(),
    /**
     * Optional: a file in public/files/ to download straight from this site, e.g. "traits-book.pdf".
     * Only for files the creator chooses to host here; otherwise leave it out.
     */
    file: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

/** Pictures on the Gallery page. Edited in src/data/gallery.yaml; images live in src/assets/gallery/. */
const gallery = defineCollection({
  loader: yamlFile('src/data/gallery.yaml'),
  schema: z.object({
    position,
    /** File name inside src/assets/gallery/, e.g. "lantern-bearer.jpg". Leave out for an empty frame. */
    image: z.string().optional(),
    alt: z.string().min(1, 'Every picture needs alt text: a short description of what it shows.'),
    caption: z.string().optional(),
    shape: z.enum(['portrait', 'landscape', 'square']).default('portrait'),
  }),
});

/** The Status page. Edited in src/data/status.yaml (guide: docs/editing-the-status-page.md). */
const status = defineCollection({
  loader: yamlFile('src/data/status.yaml'),
  schema: z.object({
    position,
    name: z.string(),
    state: z.enum(['released', 'in-progress', 'planned'], {
      error: 'state must be one of: released, in-progress, planned',
    }),
    version: z.coerce.string().optional(),
    updated: z.coerce.date().optional(),
    note: z.string().optional(),
    example: z.boolean().default(false),
  }),
});

export const collections = { links, pages, downloads, gallery, status };
