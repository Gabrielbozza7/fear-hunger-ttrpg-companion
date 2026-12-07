import { getCollection } from 'astro:content';

/** Entries of a YAML-backed collection, in the order they are written in the file. */
export async function inOrder<C extends 'downloads' | 'gallery' | 'status'>(name: C) {
  const entries = await getCollection(name);
  return entries.sort((a, b) => a.data.position - b.data.position);
}
