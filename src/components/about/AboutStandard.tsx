"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChapterReveal } from "@/components/ui/ChapterReveal";

type Standard = {
  num: string;       // "01"
  roman: string;     // "I"
  title: string;     // short headline
  text: string;      // full standard text
};

const STANDARDS: Standard[] = [
  {
    num: "01",
    roman: "I",
    title: "Whole-System Support",
    text: "The system should support the owner, the crew, the customer, and the business.",
  },
  {
    num: "02",
    roman: "II",
    title: "Understandable & Trackable",
    text: "Help build systems that make the operation easier to understand, track, and improve.",
  },
  {
    num: "03",
    roman: "III",
    title: "Speed of Capture",
    text: "A faster way to capture opportunities, follow up, and move customers forward.",
  },
  {
    num: "04",
    roman: "IV",
    title: "America First Operators",
    text: "Agency 1776 is for American operators who believe local business still matters — and that strong communities are built by people who work, build, repair, serve, and lead.",
  },
  {
    num: "05",
    roman: "V",
    title: "Tighten & Grow",
    text: "Help business owners tighten the operation and create a stronger path to growth.",
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ────────────────────────────────────────────────────────────────────────
 * Desktop pillar: compact column that expands wide on hover/focus, revealing
 * the full standard. Other pillars compress to fill the remaining width.
 * ──────────────────────────────────────────────────────────────────────── */
function Pillar({
  standard,
  index,
  active,
  onActivate,
}: {
  standard: Standard;
  index: number;
  active: boolean;
  onActivate: () => void;
}) {
  return (
    <motion.div
      onMouseEnter={onActivate}
      onFocus={onActivate}
      tabIndex={0}
      role="button"
      aria-expanded={active}
      aria-label={`Standard ${standard.roman}: ${standard.title}`}
      animate={{ flexGrow: active ? 4 : 1 }}
      transition={{ duration: 0.65, ease: EASE }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className={`pillar group relative h-[520px] min-w-0 cursor-pointer overflow-hidden border-r border-foreground/15 last:border-r-0 outline-none focus-visible:ring-1 focus-visible:ring-accent ${
        active ? "bg-surface" : "bg-background"
      } transition-colors duration-500`}
      style={{ flexBasis: 0, transitionDelay: `${index * 50}ms` }}
    >
      {/* Diagonal hatch background */}
      <span
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none text-foreground"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor, currentColor 1px, transparent 1px, transparent 22px)",
        }}
      />

      {/* Vertical accent rule on left edge — grows on active */}
      <motion.span
        aria-hidden
        animate={{ scaleY: active ? 1 : 0.25, opacity: active ? 1 : 0.5 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-3/4 bg-accent origin-center pointer-events-none"
      />

      {/* INACTIVE state — vertically rotated label */}
      <AnimatePresence mode="wait">
        {!active && (
          <motion.div
            key="inactive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col justify-between items-center py-6 px-3 z-10"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45 group-hover:text-accent transition-colors duration-300">
              Std · {standard.num}
            </span>
            {/* Vertical title — rotated */}
            <span
              className="font-mono text-[10px] tracking-[0.35em] uppercase text-foreground/55 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {standard.title}
            </span>
            <span className="font-display text-2xl text-foreground/70 group-hover:text-accent transition-colors duration-300">
              ↗
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE state — full content */}
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: EASE }}
            className="absolute inset-0 flex flex-col justify-between p-8 md:p-10 z-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-accent">
                Standard · {standard.num}
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/60">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
                Active
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide text-accent mb-3">
                {standard.title}
              </h3>
              <p className="font-display text-2xl md:text-[1.85rem] xl:text-[2.1rem] uppercase leading-[1.08] tracking-wide text-foreground max-w-xl">
                {standard.text}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45">
                {String(index + 1).padStart(2, "0")} / 05
              </span>
              <span className="h-px flex-1 mx-4 bg-accent/40" />
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent">
                Held
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corner ticks — accent on active */}
      <CornerTicks active={active} />

      {/* Bottom accent rule when active */}
      <motion.span
        aria-hidden
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left"
      />
    </motion.div>
  );
}

/* Mobile card — stacked vertically with same content, no expand interaction */
function MobileCard({ standard, index }: { standard: Standard; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className="relative bg-surface border border-foreground/15 p-6 overflow-hidden"
    >
      <div className="relative flex items-baseline justify-between gap-3 mb-4">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent">
          Standard · {standard.num}
        </span>
        <span className="font-display text-3xl text-accent leading-none">
          {standard.roman}
        </span>
      </div>
      <h3 className="relative font-display text-lg uppercase tracking-wide text-accent mb-2">
        {standard.title}
      </h3>
      <p className="relative font-display text-xl uppercase leading-[1.1] tracking-wide text-foreground">
        {standard.text}
      </p>
      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
      />
    </motion.article>
  );
}

function CornerTicks({ active }: { active: boolean }) {
  const colour = active
    ? "border-accent"
    : "border-foreground/25 group-hover:border-accent/50";
  const base = `absolute w-3 h-3 ${colour} transition-colors duration-500 pointer-events-none`;
  return (
    <>
      <span aria-hidden className={`${base} top-3 left-3 border-t border-l`} />
      <span aria-hidden className={`${base} top-3 right-3 border-t border-r`} />
      <span aria-hidden className={`${base} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${base} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

export function AboutStandard() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="standard"
      aria-labelledby="standard-heading"
      className="relative px-6 md:px-10 py-28 md:py-40 border-t border-foreground/10 overflow-hidden"
    >
      {/* Top stripe accent */}
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent/40 to-transparent pointer-events-none"
      />

      {/* Huge 1776 watermark behind */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -top-8 md:-top-16 right-0 font-display text-[16rem] md:text-[28rem] leading-[0.8] tracking-tighter text-foreground/[0.025] whitespace-nowrap"
      >
        1776.
      </span>

      {/* Blueprint grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] text-foreground pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-[1500px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-3 font-label uppercase text-[11px] tracking-[0.3em] text-foreground"
          >
            <span className="w-8 h-px bg-accent" />
            / The Five Pillars
            <span className="w-8 h-px bg-accent" />
          </motion.span>

          <h2
            id="standard-heading"
            className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] uppercase mt-5 tracking-wide"
          >
            <ChapterReveal text="Agency 1776" className="block overflow-hidden" immediate />
            <ChapterReveal
              text="Standard."
              delay={0.3}
              className="block overflow-hidden text-accent"
              immediate
            />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-xl mx-auto font-grotesk text-[14px] md:text-[15px] text-foreground/60 leading-relaxed"
          >
            Five non-negotiables that govern every system we build. Hover any
            pillar to inspect.
          </motion.p>
        </div>

        {/* ───── DESKTOP: Interactive expanding pillars ───── */}
        <div className="hidden md:flex border border-foreground/15 overflow-hidden">
          {STANDARDS.map((s, i) => (
            <Pillar
              key={s.num}
              standard={s}
              index={i}
              active={active === i}
              onActivate={() => setActive(i)}
            />
          ))}
        </div>

        {/* Active pillar index indicator */}
        <div className="hidden md:flex items-center justify-center gap-3 mt-8">
          {STANDARDS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Activate standard ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                active === i
                  ? "w-12 bg-accent"
                  : "w-2 bg-foreground/25 hover:bg-foreground/50"
              }`}
            />
          ))}
        </div>

        {/* ───── MOBILE: Stacked cards ───── */}
        <div className="md:hidden grid grid-cols-1 gap-3">
          {STANDARDS.map((s, i) => (
            <MobileCard key={s.num} standard={s} index={i} />
          ))}
        </div>

        {/* Signature footer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          className="mt-16 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-6 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
            Ratified · Agency 1776
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45">
            <span className="h-px w-12 bg-accent/40" />
            America First — America Only
            <span className="h-px w-12 bg-accent/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
