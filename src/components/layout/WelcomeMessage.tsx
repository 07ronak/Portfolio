interface WelcomeMessageProps {
  message: string;
  /** How long the splash stays up before fading out, in milliseconds. */
  duration?: number;
}

/**
 * Full-screen splash with a typing animation that fades out after `duration`.
 * Pure CSS (the fade is a delayed animation), so it ships no JavaScript.
 * Shown once per browser session: on later page loads the script in
 * BaseLayout.astro adds `welcome-seen` to <html> before the page renders,
 * which hides it from the start.
 */
const WelcomeMessage = ({ message, duration = 4000 }: WelcomeMessageProps) => (
  <div
    // The fade ends hidden, so the splash stops blocking clicks and screen
    // readers skip it; with reduced motion it disappears instantly instead
    className="fixed inset-0 flex items-center justify-center animate-welcome-out motion-reduce:[animation-duration:1ms] [.welcome-seen_&]:hidden"
    style={{ zIndex: 1000, animationDelay: `${duration}ms` }}
  >
    <div className="absolute inset-0 bg-[var(--bg-glow-4)]"></div>
    <div className="inline-block px-4">
      <span className="relative z-10 inline-block leading-normal font-light animate-typing motion-reduce:animate-none md:text-3xl text-xl text-black dark:text-white opacity-70 italic overflow-hidden whitespace-nowrap ease-in-out">
        {message}
      </span>
    </div>
  </div>
);

export default WelcomeMessage;
