"use client";

import { motion } from "framer-motion";
import { Store, Flag, Zap, Target, Crown, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ChapterReveal } from "@/components/ui/ChapterReveal";

type Tier = {
  num: string;
  name: string;
  builtFor: string;
  outcome: string;
  icon: LucideIcon;
  /** Relative scale step — 0 = smallest, 4 = biggest */
  step: 0 | 1 | 2 | 3 | 4;
};

const TIERS: Tier[] = [
  {
    num: "01",
    name: "Mainstreet",
    builtFor:
      "Solo operators, family businesses, food trucks, small local shops, and one-person businesses that need their first real system.",
    outcome:
      "Never miss another serious opportunity because everything finally has a place.",
    icon: Store,
    step: 0,
  },
  {
    num: "02",
    name: "Patriot",
    builtFor:
      "1–10 employee shops and established trades that need better customer organization, follow-up, reviews, and structure.",
    outcome:
      "Organize 30–50 leads per month, improve follow-up, and build stronger customer trust.",
    icon: Flag,
    step: 1,
  },
  {
    num: "03",
    name: "Minuteman",
    builtFor:
      "$1M–$10M businesses, multi-truck operators, and growth-focused companies that need stronger lead flow, campaign support, and better tracking.",
    outcome:
      "More booked jobs, cleaner campaigns, better reporting, and stronger growth visibility.",
    icon: Zap,
    step: 2,
  },
  {
    num: "04",
    name: "Musket",
    builtFor:
      "$10M+ operators and regional brands that need ongoing campaign management, optimization, reporting, and full digital execution.",
    outcome:
      "Market-level growth support with stronger campaigns, reporting, follow-up, and operational control.",
    icon: Target,
    step: 3,
  },
  {
    num: "05",
    name: "Command",
    builtFor:
      "$25M+ companies, franchises, multi-state operators, and businesses that want a full outside growth department.",
    outcome:
      "Replace scattered vendors and internal gaps with a full operating system, dedicated support, advanced reporting, and high-level growth execution.",
    icon: Crown,
    step: 4,
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Progressive indent + height + accent intensity per tier step */
const STEP_CONFIG = [
  { indent: "md:ml-0",   heightMin: "min-h-[160px]", titleSize: "text-3xl md:text-4xl",       intensity: "bg-surface" },
  { indent: "md:ml-[6%]",  heightMin: "min-h-[180px]", titleSize: "text-3xl md:text-5xl",     intensity: "bg-surface" },
  { indent: "md:ml-[12%]", heightMin: "min-h-[200px]", titleSize: "text-4xl md:text-6xl",     intensity: "bg-surface" },
  { indent: "md:ml-[18%]", heightMin: "min-h-[220px]", titleSize: "text-4xl md:text-[4rem]",  intensity: "bg-accent/[0.06]" },
  { indent: "md:ml-[24%]", heightMin: "min-h-[260px]", titleSize: "text-5xl md:text-[5rem]",  intensity: "bg-accent/[0.10]" },
];

function TierStep({ tier, index }: { tier: Tier; index: number }) {
  const Icon = tier.icon;
  const cfg = STEP_CONFIG[tier.step];
  const isTop = tier.step === 4;

  return (
    <motion.article
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
      whileHover={{ x: 6 }}
      className={`tier-step group relative ${cfg.indent} ${cfg.heightMin} ${cfg.intensity} border border-muted/20 hover:border-accent/60 transition-colors duration-500 overflow-hidden`}
    >
      {/* Diagonal hatch */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04] group-hover:opacity-[0.10] transition-opacity duration-500"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor, currentColor 1px, transparent 1px, transparent 22px)",
        }}
      />

      {/* GIANT number watermark on far right */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-4 md:right-8 font-display leading-[0.8] tracking-tighter text-foreground/[0.06] group-hover:text-accent/[0.22] transition-colors duration-500"
        style={{
          fontSize: `clamp(${8 + tier.step * 1.2}rem, ${10 + tier.step * 2}vw, ${12 + tier.step * 2.5}rem)`,
        }}
      >
        {tier.num}
      </span>

      {/* Left vertical accent (grows with tier) */}
      <span
        aria-hidden
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent transition-all duration-500"
        style={{ opacity: 0.3 + tier.step * 0.17 }}
      />

      {/* CROWN star on top tier */}
      {isTop && (
        <span className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-accent">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Top Tier
        </span>
      )}

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-10 p-6 md:p-8 h-full items-center">
        {/* LEFT — tier name + icon */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="flex items-center justify-center w-10 h-10 bg-accent/10 border border-accent/30 group-hover:bg-accent/25 group-hover:border-accent transition-colors duration-500"
            >
              <Icon
                aria-hidden
                className="w-5 h-5 text-accent"
                strokeWidth={1.75}
              />
            </motion.div>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45 group-hover:text-accent transition-colors duration-500">
              Tier · {tier.num}
            </span>
          </div>
          <h3 className={`font-display ${cfg.titleSize} leading-[0.95] uppercase text-foreground tracking-wide`}>
            {tier.name}
          </h3>
        </div>

        {/* RIGHT — built for + outcome */}
        <div className="md:border-l md:border-foreground/15 md:pl-8 lg:pl-10 space-y-4">
          <div>
            <span className="block font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45 mb-2">
              Built For
            </span>
            <p className="font-grotesk text-[13.5px] md:text-[14.5px] text-foreground/70 leading-relaxed">
              {tier.builtFor}
            </p>
          </div>
          <div className="pt-3 border-t border-accent/30">
            <span className="block font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-2">
              Core Outcome
            </span>
            <p className="font-grotesk text-[13.5px] md:text-[14.5px] text-foreground/85 leading-relaxed font-medium">
              {tier.outcome}
            </p>
          </div>
        </div>
      </div>

      {/* Corner ticks — accent on hover */}
      <span aria-hidden className="absolute top-3 left-3 w-3 h-3 border-t border-l border-foreground/20 group-hover:border-accent transition-colors duration-500 pointer-events-none" />
      <span aria-hidden className="absolute top-3 right-3 w-3 h-3 border-t border-r border-foreground/20 group-hover:border-accent transition-colors duration-500 pointer-events-none" />
      <span aria-hidden className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-foreground/20 group-hover:border-accent transition-colors duration-500 pointer-events-none" />
      <span aria-hidden className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-foreground/20 group-hover:border-accent transition-colors duration-500 pointer-events-none" />

      {/* Hover arrow indicator — top right */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, x: -6 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="absolute top-4 right-4 hidden md:flex items-center gap-1 font-mono text-[10px] tracking-[0.3em] uppercase text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
      </motion.span>
    </motion.article>
  );
}

export function ServicesTiers() {
  return (
    <section
      id="services-tiers"
      aria-labelledby="services-tiers-heading"
      className="relative px-6 md:px-10 py-24 md:py-32 border-t border-foreground/10 overflow-hidden"
    >
      <div className="relative max-w-[1500px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="flex-1">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-3 font-label uppercase text-[11px] tracking-[0.3em] text-foreground"
            >
              <span className="w-8 h-px bg-accent" />/ The Tier Ladder
            </motion.span>

            <h2
              id="services-tiers-heading"
              className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] uppercase mt-4 tracking-wide"
            >
              <ChapterReveal text="Built Around" className="block overflow-hidden" />
              <ChapterReveal
                text="5 Tiers."
                delay={0.3}
                className="block overflow-hidden text-accent"
              />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="md:max-w-sm font-grotesk text-[15px] text-foreground/60 leading-relaxed"
          >
            A climbing ladder, not a menu. Each tier reaches further than the
            last — match your stage, then grow into the next.
          </motion.p>
        </div>

        {/* Ascending staircase */}
        <div className="relative space-y-3 md:space-y-4">
          {/* Decorative ascending arrow indicator on far left */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 -ml-2 pointer-events-none">
            <div className="relative h-full flex flex-col items-center">
              <span className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-accent/5 via-accent/50 to-accent" />
              <span className="absolute bottom-0 -ml-1 font-mono text-[10px] tracking-[0.3em] uppercase text-accent rotate-90 origin-bottom-left translate-y-2 whitespace-nowrap">
                ↑ Scale
              </span>
            </div>
          </div>

          {TIERS.map((t, i) => (
            <TierStep key={t.num} tier={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
