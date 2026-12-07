import { getCollection } from 'astro:content';

/** Display order for the outside links; anything not listed here comes after, alphabetically. */
const ORDER = ['itch', 'discord', 'patreon', 'bluesky', 'translation-pt'];

export async function getLinks() {
  const links = await getCollection('links');
  const rank = (id: string) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);
  return links.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
}

export async function getLink(id: string) {
  const link = (await getLinks()).find((l) => l.id === id);
  if (!link) throw new Error(`Link "${id}" is missing from src/data/links.yaml`);
  return link.data;
}
