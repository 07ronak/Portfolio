import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** localStorage key, shared with the theme script in BaseLayout.astro. */
const STORAGE_KEY = "theme";
/** Keep in sync with the durations in src/styles/global.css. */
const TRANSITION_MS = 400;

const isDark = () => document.documentElement.classList.contains("dark");

/** Switches theme, remembers the choice, and animates the change. */
function setTheme(dark: boolean) {
  const root = document.documentElement;
  const apply = () => {
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Storage unavailable (e.g. private mode): the switch still works for this visit
    }
  };

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
  } else if (document.startViewTransition) {
    // Crossfade the whole page
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(apply);
    // Clicking again mid-fade skips this transition, which rejects `ready`:
    // expected, so don't report it as an error
    transition.ready.catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  } else {
    // Older browsers: fade colors
    root.classList.add("theme-fade");
    apply();
    setTimeout(() => root.classList.remove("theme-fade"), TRANSITION_MS);
  }
}

/**
 * Light/dark switch. Both icons are rendered and CSS shows the right one, so
 * the server-rendered HTML is correct before React hydrates (no flicker).
 */
const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  // Track the real theme (the page script sets it before this component loads)
  useEffect(() => {
    setDark(isDark());
    const observer = new MutationObserver(() => setDark(isDark()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => setTheme(!isDark())}
      aria-label="Dark mode"
      aria-pressed={dark}
      title="Toggle dark mode"
      className="-m-2 p-2 rounded-full text-black dark:text-gray-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
    >
      <Moon className="w-6 h-6 dark:hidden" aria-hidden="true" />
      <Sun className="hidden w-6 h-6 dark:block" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
