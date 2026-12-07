import { getCollection } from 'astro:content';

/** All published rules chapters, in reading order. Drafts show only in local development. */
export async function getRules() {
  const rules = await getCollection('rules', ({ data }) => import.meta.env.DEV || !data.draft);
  return rules.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}
