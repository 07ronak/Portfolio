import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

/** An image ready for the page, handed to React components as plain data. */
export interface PageImage {
  src: string;
  width: number;
  height: number;
}

/** WebP quality for photos that Astro re-encodes. */
const PHOTO_QUALITY = 90;

/**
 * Serves an image file exactly as stored (Astro only fingerprints it for caching).
 * Used for screenshots, which are kept as lossless WebP (`bun run images:webp`)
 * so they stay pixel-identical, and for SVGs.
 */
export function originalImage(source: ImageMetadata): PageImage {
  return { src: source.src, width: source.width, height: source.height };
}

/**
 * Re-encodes a photo as lossy WebP at its original pixel size. Keeping the
 * size keeps the aspect ratio exact, so the layout doesn't move.
 */
export async function compressedPhoto(
  source: ImageMetadata,
): Promise<PageImage> {
  // Only hand the metadata to getImage: reading its fields here would make
  // Astro also copy the uncompressed original into the build.
  const image = await getImage({ src: source, quality: PHOTO_QUALITY });
  return {
    src: image.src,
    width: Number(image.attributes.width),
    height: Number(image.attributes.height),
  };
}
