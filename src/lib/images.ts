import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

/** An image ready for the page, handed to React components as plain data. */
export interface PageImage {
  src: string;
  width: number;
  height: number;
  /** Sharper versions for high-density screens, as an `<img srcset>` value. */
  srcSet?: string;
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

interface OptimizeOptions {
  /** Display width in CSS pixels; defaults to the image's own width. */
  width?: number;
  /** Pixel densities to generate, e.g. `[1, 2]` for retina screens. */
  densities?: number[];
  /** WebP quality; defaults to Astro's own setting. */
  quality?: number;
}

/**
 * Processes an image the way Astro's `<Image>` component does: rasters become
 * WebP (resized when `width` is given), SVGs pass through unchanged. For React
 * components, which can't use `<Image>` themselves.
 */
export async function optimizedImage(
  source: ImageMetadata,
  options: OptimizeOptions = {},
): Promise<PageImage> {
  // Only hand the metadata to getImage: reading its fields here would make
  // Astro also copy the unprocessed original into the build.
  const image = await getImage({ src: source, ...options });
  return {
    src: image.src,
    width: Number(image.attributes.width),
    height: Number(image.attributes.height),
    ...(image.srcSet.attribute && { srcSet: image.srcSet.attribute }),
  };
}

/**
 * Re-encodes a photo as lossy WebP at its original pixel size. Keeping the
 * size keeps the aspect ratio exact, so the layout doesn't move.
 */
export function compressedPhoto(source: ImageMetadata): Promise<PageImage> {
  return optimizedImage(source, { quality: PHOTO_QUALITY });
}
