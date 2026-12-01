import { CheckCircle, Code, ExternalLink, Trophy } from "lucide-react";
import type { LeetCodeLinks, LeetCodeStats } from "../../data/leetcode";
import type { PageImage } from "../../lib/images";
import GithubIcon from "../ui/GithubIcon";
import SectionHeading from "../ui/SectionHeading";

/** Reel speed: seconds each image takes to pass by (higher = slower). */
const SECONDS_PER_IMAGE = 8;

// Wheel geometry (in SVG units, viewBox is 200x200)
const R = 90;
const C = 2 * Math.PI * R;

const LEVEL_STYLES = [
  {
    key: "easy",
    name: "Easy",
    color: "#10b981",
    dot: "bg-green-500",
    text: "text-green-600 dark:text-green-400",
  },
  {
    key: "medium",
    name: "Medium",
    color: "#f59e0b",
    dot: "bg-yellow-500",
    text: "text-yellow-600 dark:text-yellow-400",
  },
  {
    key: "hard",
    name: "Hard",
    color: "#ef4444",
    dot: "bg-red-500",
    text: "text-red-600 dark:text-red-400",
  },
] as const;

interface ArcProps {
  value: number;
  total: number;
  /** Where this section of the wheel starts, in degrees. */
  start: number;
  color: string;
  opacity?: number;
}

const Arc = ({ value, total, start, color, opacity = 1 }: ArcProps) => (
  <circle
    cx="100"
    cy="100"
    r={R}
    fill="none"
    stroke={color}
    strokeWidth={10}
    strokeLinecap="round"
    opacity={opacity}
    strokeDasharray={`${(value / total) * C} ${C}`}
    style={{
      transform: `rotate(${start - 180}deg)`,
      transformOrigin: "100px 100px",
    }}
  />
);

/** Endlessly scrolling strip of screenshots; fills its box, leaving space on top. */
const Reel = ({ images }: { images: PageImage[] }) => (
  <div className="absolute inset-x-0 bottom-0 top-10 flex flex-col">
    <style>{`
      @keyframes reel-scroll {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      .reel-track {
        animation: reel-scroll ${images.length * SECONDS_PER_IMAGE}s linear infinite;
      }
      .reel-track:hover { animation-play-state: paused; }
    `}</style>

    <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
      Some kind words from the LeetCode community 💬
    </p>

    {/* With reduced motion the reel stands still and scrolls by hand */}
    <div className="flex-1 min-h-0 overflow-hidden motion-reduce:overflow-x-auto">
      {/* Images are listed twice so the loop has no visible jump */}
      <div className="reel-track flex w-max h-full">
        {[...images, ...images].map((image, i) => (
          <img
            key={i}
            src={image.src}
            width={image.width}
            height={image.height}
            alt={`LeetCode comment ${(i % images.length) + 1}`}
            decoding="async"
            className={`h-full w-auto mr-3 rounded-md ${
              i >= images.length ? "motion-reduce:hidden" : ""
            }`}
          />
        ))}
      </div>
    </div>
  </div>
);

interface LeetCodeProps {
  stats: LeetCodeStats;
  links: LeetCodeLinks;
  reelImages: PageImage[];
}

const LeetCode = ({ stats, links, reelImages }: LeetCodeProps) => {
  const solved = stats.easy.solved + stats.medium.solved + stats.hard.solved;
  const total = stats.easy.total + stats.medium.total + stats.hard.total;

  // Each difficulty gets a slice of the wheel proportional to its problem count
  let start = 0;
  const levels = LEVEL_STYLES.map((style) => {
    const level = { ...style, ...stats[style.key], start };
    start += (level.total / total) * 360;
    return level;
  });

  const cardClass =
    "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm";
  const titleClass =
    "text-base font-semibold text-gray-800 dark:text-gray-100 mb-3 flex items-center";

  return (
    <div className="px-1 mb-24">
      <SectionHeading
        title="LeetCode Progress"
        className="flex items-center mt-12 mb-6"
      />

      <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
        My journey through algorithmic problem-solving and competitive
        programming challenges 💻
      </p>

      {/* Two columns with a wide empty gap in the middle */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-x-10 xl:gap-x-20">
        {/* Left: Wheel + Reel */}
        <div className="flex flex-col items-center gap-8 min-w-0">
          {/* Wheel scales with the column width */}
          <div className="relative w-2/5 aspect-square">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth={10}
                className="dark:stroke-gray-700"
              />
              {levels.map((l) => (
                <Arc
                  key={`bg-${l.name}`}
                  value={l.total}
                  total={total}
                  start={l.start}
                  color={l.color}
                  opacity={0.3}
                />
              ))}
              {levels.map((l) => (
                <Arc
                  key={l.name}
                  value={l.solved}
                  total={total}
                  start={l.start}
                  color={l.color}
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                {solved}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                /{total}
              </div>
              <div className="text-xs text-green-600 dark:text-green-400 font-medium mt-1 flex items-center">
                <CheckCircle className="w-3 h-3 mr-1" />
                Solved
              </div>
            </div>
          </div>

          {/* Reel takes all remaining height, down to the bottom of the buttons */}
          <div className="relative w-full flex-1 min-h-[10rem]">
            <Reel images={reelImages} />
          </div>
        </div>

        {/* Right: Stats + Buttons */}
        <div className="flex flex-col gap-5">
          {/* Problem Categories */}
          <div className={cardClass}>
            <h3 className={titleClass}>
              <Code className="w-4 h-4 mr-2" />
              Problem Categories
            </h3>

            <div className="space-y-3">
              {levels.map((l) => (
                <div key={l.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${l.dot}`}></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {l.name}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className={`font-semibold ${l.text}`}>
                      {l.solved}
                    </span>
                    <span className="text-gray-400"> / {l.total}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance */}
          <div className={cardClass}>
            <h3 className={titleClass}>
              <Trophy className="w-4 h-4 mr-2" />
              Performance
            </h3>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Acceptance Rate
                </span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {stats.acceptanceRate}%
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Total Submissions
                </span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {stats.submissions}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Problems Solved
                </span>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                  {solved}
                </span>
              </div>

              <div className="pt-2.5 border-t border-gray-100 dark:border-gray-800 text-center">
                <span className="text-sm font-semibold text-orange-500">
                  🧢 I have the official LeetCode Cap :)
                </span>
              </div>
            </div>
          </div>

          {/* Profile Links */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={links.profile}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg transition-all duration-200 hover:from-orange-600 hover:to-red-600 hover:shadow-lg hover:-translate-y-0.5 font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View LeetCode Profile</span>
            </a>

            <a
              href={links.dsaRepository}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-1 px-6 py-3 bg-gradient-to-r from-gray-900 to-black text-white dark:ring-1 dark:ring-gray-700 rounded-lg transition-all duration-200 hover:to-gray-800 hover:shadow-lg hover:-translate-y-0.5 font-medium"
            >
              <GithubIcon className="w-4 h-4" />
              <span>JavaScript DSA Repository</span>
            </a>
          </div>
        </div>
      </div>

      <hr className="mt-10 border-gray-300 dark:border-gray-700" />
    </div>
  );
};

export default LeetCode;
