"use client";
import { motion } from "framer-motion";
import { ChapterReveal } from "@/components/ui/ChapterReveal";
import { RedButton } from "@/components/ui/RedButton";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ReadyCTA() {
  return (
    <section
      id="ready-cta"
      aria-labelledby="ready-cta-heading"
      className="relative py-24 md:py-40 px-6 md:px-10 overflow-hidden"
    >
      {/* Background accent bar — slim red rule top + bottom */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-accent/30"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-accent/30"
      />

      {/* Diagonal hatch background */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor, currentColor 1px, transparent 1px, transparent 22px)",
        }}
      />

      {/* HUGE background watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-10 md:-top-16 left-1/2 -translate-x-1/2 font-display text-[16rem] md:text-[28rem] leading-[0.8] tracking-tighter text-foreground/[0.025] whitespace-nowrap"
      >
        READY
      </span>

      <div className="relative max-w-[1400px] mx-auto text-center">
        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-3 font-label uppercase text-[11px] tracking-[0.3em] text-foreground"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          / Next Step
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        </motion.span>

        {/* H2 — big and bold */}
        <h2
          id="ready-cta-heading"
          className="font-display text-6xl md:text-8xl xl:text-[10rem] leading-[0.9] uppercase mt-6 md:mt-8"
        >
          <ChapterReveal
            text="Ready to Get"
            className="block overflow-hidden"
          />
          <span className="relative inline-block">
            <ChapterReveal
              text="More Jobs?"
              delay={0.3}
              className="block overflow-hidden text-accent"
            />
          </span>
        </h2>

        {/* Subtext (subtle) */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
          className="mt-8 md:mt-10 max-w-md mx-auto font-grotesk text-[14px] md:text-[15px] text-foreground/55 leading-relaxed"
        >
          One call. We map your lead flow, follow-up gaps, and the system that
          gets you booked.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
          className="mt-10 md:mt-12 flex justify-center"
        >
          <RedButton href="/contact" size="lg">
            Book a Call
          </RedButton>
        </motion.div>

        {/* Footer-style indicator dots */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 1.0, ease: EASE }}
          className="mt-14 md:mt-20 flex items-center justify-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/40"
        >
          <span className="h-px w-12 bg-foreground/20" />
          <span>No pitch. Just a plan.</span>
          <span className="h-px w-12 bg-foreground/20" />
        </motion.div>
      </div>
    </section>
  );
}
