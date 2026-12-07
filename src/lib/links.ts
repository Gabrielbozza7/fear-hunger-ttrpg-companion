import { getCollection } from 'astro:content';

/** Outside links in the order they are written in src/data/links.yaml. */
export async function getLinks() {
  const links = await getCollection('links');
  return links.sort((a, b) => a.data.position - b.data.position);
}

export async function getLink(id: string) {
  const link = (await getLinks()).find((l) => l.id === id);
  if (!link) throw new Error(`Link "${id}" is missing from src/data/links.yaml`);
  return link.data;
}
