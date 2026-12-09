import { motion, useReducedMotion } from "motion/react";
import { useContent } from "../utils/UseLanguage.js";
import { toggleTheme, useTheme } from "../utils/UseTheme.js";

/**
 * Light / dark switch, sitting beside the language switch.
 *
 * Not a sun and a moon: the glyph is a hairline circle, half filled, the
 * same mark in both themes. Switching turns it half a revolution so the
 * filled side swaps, which says "the page inverts" without borrowing a
 * weather icon. It shares the language pill's tint and height so the two
 * read as one set of controls.
 *
 * The accessible name says what pressing it will DO, in the page's language.
 *
 * @param {object} props
 * @param {"pill"|"menu"} [props.variant] Same sizes as LanguageToggle.
 */
export default function ThemeToggle({ variant = "pill", className = "" }) {
  const theme = useTheme();
  const { nav } = useContent();
  const prefersReducedMotion = useReducedMotion();
  const compact = variant === "pill";
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? nav.themeToLight : nav.themeToDark}
      title={isDark ? nav.themeToLight : nav.themeToDark}
      className={`pressable inline-flex shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink transition-colors duration-200 hover:bg-ink/10 ${
        compact ? "h-10 w-10" : "h-12 w-12"
      } ${className}`}
    >
      <motion.svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        focusable="false"
        className={compact ? "h-[1.125rem] w-[1.125rem]" : "h-5 w-5"}
        initial={false}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.15 }
        }
      >
        <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path d="M10 1.75 A8.25 8.25 0 0 1 10 18.25 Z" fill="currentColor" />
        <circle cx="10" cy="10" r="1.6" className="fill-champagne-deep" />
      </motion.svg>
    </button>
  );
}
