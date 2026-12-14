import type { ImageMetadata } from "astro";
import { originalImage, type PageImage } from "../lib/images";

interface DifficultyStats {
  solved: number;
  total: number;
}

export interface LeetCodeStats {
  easy: DifficultyStats;
  medium: DifficultyStats;
  hard: DifficultyStats;
  acceptanceRate: number;
  submissions: number;
}

export interface LeetCodeLinks {
  profile: string;
  dsaRepository: string;
}

export const leetcodeStats: LeetCodeStats = {
  easy: { solved: 289, total: 980 },
  medium: { solved: 469, total: 2162 },
  hard: { solved: 153, total: 10000 },
  acceptanceRate: 74.4,
  submissions: 3804,
};

export const leetcodeLinks: LeetCodeLinks = {
  profile: "https://leetcode.com/u/botronak07/",
  dsaRepository: "https://github.com/07ronak/JS-DSA",
};

/**
 * Screenshots for the "kind words" reel. Every numbered image in
 * src/assets/images/leetcode/ is picked up automatically, in numeric order
 * (1.webp, 2.webp, ...), so adding a screenshot only means adding the file
 * (convert it first with `bun run images:webp`).
 */
const reelModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/leetcode/*.{webp,png,jpg,jpeg}",
  { eager: true },
);

const fileNumber = (path: string) => Number(path.match(/(\d+)\.\w+$/)?.[1]);

export const reelImages: PageImage[] = Object.entries(reelModules)
  .filter(([path]) => /\/\d+\.\w+$/.test(path))
  .sort(([a], [b]) => fileNumber(a) - fileNumber(b))
  .map(([, module]) => originalImage(module.default));
