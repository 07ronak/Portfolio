import { useEffect, useState } from "react";

interface WelcomeMessageProps {
  message: string;
  /** How long the splash stays up, in milliseconds. */
  duration?: number;
}

/**
 * Full-screen splash with a typing animation that fades out after `duration`.
 * Shown once per browser session: on later page loads the script in
 * BaseLayout.astro adds `welcome-seen` to <html> before the page renders,
 * which hides it from the start.
 */
const WelcomeMessage = ({ message, duration = 4000 }: WelcomeMessageProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center transition-opacity duration-500 motion-reduce:transition-none [.welcome-seen_&]:hidden ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ zIndex: 1000 }}
      aria-hidden={!isVisible}
    >
      <div className="absolute inset-0 bg-[var(--bg-glow-4)]"></div>
      <div className="inline-block px-4">
        <span className="relative z-10 inline-block leading-normal font-light animate-typing motion-reduce:animate-none md:text-3xl text-xl text-black dark:text-white opacity-70 italic overflow-hidden whitespace-nowrap ease-in-out">
          {message}
        </span>
      </div>
    </div>
  );
};

export default WelcomeMessage;
