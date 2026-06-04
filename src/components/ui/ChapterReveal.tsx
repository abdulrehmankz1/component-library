"use client";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  /** The string to reveal one character at a time. */
  text: string;
  /** Seconds to wait before the first character animates. */
  delay?: number;
  /** Seconds added per character index. */
  staggerStep?: number;
  /** Optional className applied to the wrapping span. */
  className?: string;
  /** Viewport margin string passed through to Framer's `viewport.margin`. */
  margin?: string;
  /** Per-character animation duration in seconds. */
  duration?: number;
  /** Initial Y offset (px) each character rises from. */
  rise?: number;
  /**
   * Skip in-view detection and animate on mount. Useful inside pinned /
   * transformed sections where IntersectionObserver doesn't fire reliably.
   */
  immediate?: boolean;
};

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * "Chapter Zero" character reveal — each character of `text` rises a small
 * distance from below and settles into place, staggered by `staggerStep`.
 * Users with `prefers-reduced-motion` get plain static text, no animation.
 */
export function ChapterReveal({
  text,
  delay = 0,
  staggerStep = 0.03,
  className,
  margin = "0px",
  duration = 0.7,
  rise = 16,
  immediate = false,
}: Props) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const motionProps = immediate
    ? {
        initial: { y: rise, opacity: 1 },
        animate: { y: 0, opacity: 1 },
      }
    : {
        initial: { y: rise, opacity: 1 },
        whileInView: { y: 0, opacity: 1 },
        viewport: { once: true, margin },
      };

  const words = text.split(" ");
  let charIdx = 0;

  return (
    <span className={className}>
      {words.map((word, wIdx) => {
        const chars = word.split("").map((ch) => {
          const i = charIdx++;
          return (
            <motion.span
              key={i}
              className="inline-block"
              {...motionProps}
              transition={{
                delay: delay + i * staggerStep,
                duration,
                ease: EASE,
              }}
            >
              {ch}
            </motion.span>
          );
        });
        return (
          <span key={wIdx}>
            <span className="inline-block">{chars}</span>
            {wIdx < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}
