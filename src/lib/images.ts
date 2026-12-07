import type { ImageMetadata } from 'astro';

/**
 * Every image in src/assets/gallery/, keyed by file name. This one folder holds all of the
 * creator's art: gallery pictures and the home page cover alike.
 */
const files = import.meta.glob<ImageMetadata>('../assets/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
const byName = new Map(Object.entries(files).map(([path, img]) => [path.split('/').pop()!, img]));

/** Look up an image by file name, with an error a non-developer can act on. */
export function artImage(fileName: string, usedIn: string): ImageMetadata {
  const img = byName.get(fileName);
  if (!img) {
    throw new Error(
      `${usedIn} uses the picture "${fileName}", but there is no file with that exact name in src/assets/gallery/. ` +
        'Check the spelling, including capital letters and the ending (.jpg, .png, ...).',
    );
  }
  return img;
}
