/**
 * Converts images to lossless WebP: pixel-identical to the source, much smaller
 * than PNG. Use it for screenshots before adding them to src/assets/images/.
 *
 *   bun run images:webp src/assets/images/leetcode/18.png [more files...]
 *
 * Each input is replaced by a .webp file next to it. The script fails without
 * deleting anything if a converted image does not match its source exactly.
 */
import { stat, unlink, writeFile } from "node:fs/promises";
import sharp from "sharp";

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("usage: bun run images:webp <image> [image...]");
  process.exit(1);
}

const pixels = (input: string | Buffer) =>
  sharp(input).ensureAlpha().raw().toBuffer();

for (const file of files) {
  const target = file.replace(/\.[^./\\]+$/, ".webp");
  if (target === file) {
    console.log(`skip ${file} (already WebP)`);
    continue;
  }
  const webp = await sharp(file).webp({ lossless: true, effort: 6 }).toBuffer();
  if (!(await pixels(file)).equals(await pixels(webp))) {
    throw new Error(
      `${file}: converted pixels differ from the source; nothing was changed`,
    );
  }
  const before = (await stat(file)).size;
  await writeFile(target, webp);
  await unlink(file);
  const kb = (bytes: number) => `${(bytes / 1024).toFixed(0)} KB`;
  console.log(`${file} -> ${target} (${kb(before)} -> ${kb(webp.length)})`);
}
