"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChapterReveal } from "@/components/ui/ChapterReveal";

type Step = {
  num: string;
  title: string;
  desc: string;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Submit the Business Brief",
    desc: "Tell us where the business is now, what is broken, what tools you use, and what growth looks like.",
  },
  {
    num: "02",
    title: "Get a Tier Recommendation",
    desc: "We match the business to the right Agency 1776 tier based on size, goals, current system, lead flow, and support needs.",
  },
  {
    num: "03",
    title: "Build the System",
    desc: "We build the customer system, workflows, pages, follow-up, review process, reporting, and campaign structure.",
  },
  {
    num: "04",
    title: "Deploy and Optimize",
    desc: "The system goes live, the team gets direction, and the business starts operating with more control.",
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function StepNode({
  step,
  index,
  side,
}: {
  step: Step;
  index: number;
  side: "left" | "right";
}) {
  const isLeft = side === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
      className="step-node relative grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-10 py-10 md:py-16"
    >
      {/* MOBILE: number on left, content on right */}
      <div className="md:hidden">
        <BigNumber num={step.num} index={index} />
      </div>
      <div className="md:hidden">
        <StepContent step={step} index={index} align="left" />
      </div>

      {/* DESKTOP: alternating sides */}
      <div className={`hidden md:block ${isLeft ? "" : ""}`}>
        {isLeft && <StepContent step={step} index={index} align="right" />}
      </div>
      <div className="hidden md:flex justify-center">
        <BigNumber num={step.num} index={index} />
      </div>
      <div className={`hidden md:block ${!isLeft ? "" : ""}`}>
        {!isLeft && <StepContent step={step} index={index} align="left" />}
      </div>
    </motion.div>
  );
}

function BigNumber({ num, index }: { num: string; index: number }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Single circle with number */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.7,
          delay: 0.1 + index * 0.15,
          ease: EASE,
        }}
        whileHover={{ scale: 1.06 }}
        className="relative z-10 flex items-center justify-center w-24 h-24 md:w-32 md:h-32 bg-background border-2 border-accent rounded-full cursor-default"
      >
        <span className="font-display text-4xl md:text-5xl text-accent leading-none">
          {num}
        </span>
        {/* Cardinal tick marks on the circle */}
        <span aria-hidden className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-px bg-accent" />
        <span aria-hidden className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-px bg-accent" />
        <span aria-hidden className="absolute top-1/2 -left-1 -translate-y-1/2 h-2 w-px bg-accent" />
        <span aria-hidden className="absolute top-1/2 -right-1 -translate-y-1/2 h-2 w-px bg-accent" />
      </motion.div>

      {/* "STEP" label — plain text below the circle, no second ring */}
      <span className="mt-3 md:mt-4 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/45">
        Step
      </span>
    </div>
  );
}

function StepContent({
  step,
  index,
  align,
}: {
  step: Step;
  index: number;
  align: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "right" ? 24 : -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.3 + index * 0.1, ease: EASE }}
      className={`relative ${align === "right" ? "md:text-right md:pl-0 md:pr-4" : "md:text-left md:pr-0 md:pl-4"}`}
    >
      <h3 className="font-display text-2xl md:text-3xl xl:text-4xl leading-[1.05] uppercase tracking-wide text-foreground mb-3">
        {step.title}
      </h3>
      <p
        className={`font-grotesk text-[14px] md:text-[15px] text-foreground/65 leading-relaxed max-w-md ${
          align === "right" ? "md:ml-auto" : ""
        }`}
      >
        {step.desc}
      </p>
    </motion.div>
  );
}

export function ServicesHowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 50%"],
  });
  // Animated central path height
  const pathHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="services-how"
      aria-labelledby="services-how-heading"
      className="relative px-6 md:px-10 py-24 md:py-32 border-t border-foreground/10 overflow-hidden"
    >
      {/* Subtle blueprint grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03] text-foreground pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-3 font-label uppercase text-[11px] tracking-[0.3em] text-foreground"
          >
            <span className="w-8 h-px bg-accent" />/ Four Milestones
            <span className="w-8 h-px bg-accent" />
          </motion.span>

          <h2
            id="services-how-heading"
            className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] uppercase mt-5 tracking-wide"
          >
            <ChapterReveal text="How It" className="block overflow-hidden" />
            <ChapterReveal
              text="Works."
              delay={0.3}
              className="block overflow-hidden text-accent"
            />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-xl mx-auto font-grotesk text-[14px] md:text-[15px] text-foreground/60 leading-relaxed"
          >
            Four checkpoints from brief to deploy. The path every Agency 1776
            build follows.
          </motion.p>
        </div>

        {/* Path with milestone nodes */}
        <div ref={containerRef} className="relative max-w-[1100px] mx-auto">
          {/* Mobile rail (left edge) */}
          <span
            aria-hidden
            className="md:hidden absolute top-0 bottom-0 left-12 w-px bg-foreground/15"
          />
          <motion.span
            aria-hidden
            style={{ height: pathHeight }}
            className="md:hidden absolute top-0 left-12 w-[2px] -translate-x-[1px] bg-gradient-to-b from-accent/0 via-accent to-accent/0"
          />

          {/* Desktop rail (centered) */}
          <span
            aria-hidden
            className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-foreground/15"
          />
          <motion.span
            aria-hidden
            style={{ height: pathHeight }}
            className="hidden md:block absolute top-0 left-1/2 -translate-x-[1px] w-[2px] bg-gradient-to-b from-accent/0 via-accent to-accent/0"
          />

          {STEPS.map((s, i) => (
            <StepNode
              key={s.num}
              step={s}
              index={i}
              side={i % 2 === 0 ? "left" : "right"}
            />
          ))}

          {/* End marker — accent dot, shifted left of center on the rail */}
          <motion.div
            aria-hidden
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
            className="absolute bottom-0 left-[50px] md:left-[calc(50%-5px)] -translate-x-1/2 translate-y-1/2 flex items-center justify-center pointer-events-none"
          >
            <span className="block w-4 h-4 rounded-full bg-accent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
