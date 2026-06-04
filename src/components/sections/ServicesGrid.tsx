"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Magnet,
  PhoneIncoming,
  ClipboardCheck,
  Star,
  RefreshCw,
  MonitorSmartphone,
  Megaphone,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ChapterReveal } from "@/components/ui/ChapterReveal";
import { RedButton } from "@/components/ui/RedButton";

type Service = {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    num: "01",
    title: "Lead tracking",
    desc: "Every call, form, and quote request — captured in one organized place. Never lose a lead again.",
    icon: Magnet,
  },
  {
    num: "02",
    title: "Missed-call follow-up",
    desc: "When you can't pick up, we instantly text the caller back. They feel heard, you stay top of mind.",
    icon: PhoneIncoming,
  },
  {
    num: "03",
    title: "Estimate follow-up",
    desc: "Automated reminders for every open estimate, so you stop wondering whether the customer is ready.",
    icon: ClipboardCheck,
  },
  {
    num: "04",
    title: "Review requests",
    desc: "Automatically ask happy customers for a review right after the job. More 5-stars, on autopilot.",
    icon: Star,
  },
  {
    num: "05",
    title: "Old lead follow-up",
    desc: "Bring back cold leads and past customers with smart re-engagement campaigns that fill quiet weeks.",
    icon: RefreshCw,
  },
  {
    num: "06",
    title: "Landing pages",
    desc: "High-converting landing pages built for contractors. Turn clicks into real, contactable leads.",
    icon: MonitorSmartphone,
  },
  {
    num: "07",
    title: "Ads & campaign support",
    desc: "We connect your ad spend to actual follow-up. Every lead from your ads gets worked, not wasted.",
    icon: Megaphone,
  },
  {
    num: "08",
    title: "Simple reporting",
    desc: "Simple dashboards show what's working and where leads are slipping through the cracks.",
    icon: BarChart3,
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function NodeDot({ Icon }: { Icon: LucideIcon }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
      className="relative z-10 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-background border-2 border-accent group/node"
    >
      <Icon
        aria-hidden="true"
        className="w-5 h-5 md:w-6 md:h-6 text-accent transition-transform duration-300 group-hover/node:scale-110"
        strokeWidth={1.75}
      />
    </motion.div>
  );
}

function TimelineNode({
  service,
  side,
}: {
  service: Service;
  side: "left" | "right";
}) {
  const isLeft = side === "left";
  return (
    <>
      {/* MOBILE: node left, card right (always) */}
      <div className="md:hidden relative grid grid-cols-[auto_1fr] items-start gap-5 py-5">
        <NodeDot Icon={service.icon} />
        <ServiceCard service={service} align="left" />
      </div>

      {/* DESKTOP: alternating left/right around center axis */}
      <div className="hidden md:grid relative grid-cols-[1fr_auto_1fr] items-center gap-8 py-10">
        <div className="flex justify-end">
          {isLeft && <ServiceCard service={service} align="right" />}
        </div>
        <NodeDot Icon={service.icon} />
        <div className="flex justify-start">
          {!isLeft && <ServiceCard service={service} align="left" />}
        </div>
      </div>
    </>
  );
}

function ServiceCard({
  service,
  align,
}: {
  service: Service;
  align: "left" | "right";
}) {
  return (
    <motion.article
      initial={{ opacity: 0, x: align === "right" ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
      whileHover={{ y: -4 }}
      className={`service-card group relative bg-surface border border-muted/20 hover:border-accent/50 transition-colors duration-300 p-5 md:p-6 overflow-hidden w-full max-w-md ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      {/* Number badge — opposite side of card text */}
      <span
        aria-hidden="true"
        className={`block font-mono text-[11px] tracking-[0.25em] text-foreground/40 group-hover:text-accent transition-colors duration-300 mb-2`}
      >
        / {service.num} —
      </span>

      <h3 className="font-display text-2xl md:text-3xl uppercase leading-[0.95] text-foreground">
        {service.title}
      </h3>

      <p className={`mt-3 font-grotesk text-[13px] md:text-[14px] text-foreground/65 group-hover:text-foreground/85 leading-relaxed transition-colors duration-300 ${align === "right" ? "ml-auto" : ""}`} style={{ maxWidth: "32ch" }}>
        {service.desc}
      </p>

      {/* Connector line that draws toward the center axis on hover */}
      <span
        aria-hidden="true"
        className={`absolute top-1/2 ${
          align === "right" ? "right-full" : "left-full"
        } w-0 group-hover:w-6 md:group-hover:w-10 h-px bg-accent transition-all duration-500 ease-out`}
      />

      {/* Bottom accent rule on hover */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent group-hover:w-full transition-all duration-500 ease-out"
      />
    </motion.article>
  );
}

export default function ServicesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 60%"],
  });

  // Animated center line height (0% → 100% as user scrolls through timeline)
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="services-grid"
      aria-labelledby="services-grid-heading"
      className="relative py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header — centered */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-block font-label uppercase text-[11px] md:text-[12px] tracking-[0.3em] text-foreground"
          >
            Everything You Need
          </motion.span>

          <h2
            id="services-grid-heading"
            className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.95] uppercase mt-4"
          >
            <ChapterReveal text="All in" className="block overflow-hidden" />
            <ChapterReveal
              text="one place."
              delay={0.25}
              className="block overflow-hidden"
            />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="mt-8 md:mt-10 mx-auto max-w-xl font-grotesk text-[14px] md:text-[15px] text-foreground/60 leading-relaxed"
          >
            Eight services working together to capture every lead and turn it
            into a booked job.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative max-w-[1100px] mx-auto">
          {/* Background rail (full track, faded) */}
          <span
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2 bg-muted/20"
          />
          {/* Animated rail (draws on scroll) */}
          <motion.span
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute left-6 md:left-1/2 top-0 w-[2px] md:-translate-x-[1px] bg-gradient-to-b from-accent via-accent to-accent/0"
          />

          {/* Nodes */}
          <div className="relative">
            {SERVICES.map((s, i) => (
              <TimelineNode
                key={s.num}
                service={s}
                side={i % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-surface border border-muted/20 p-6 md:p-7 max-w-[1100px] mx-auto"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 border border-accent/30">
              <ShieldCheck
                aria-hidden="true"
                className="w-5 h-5 text-accent"
                strokeWidth={1.75}
              />
            </span>
            <div>
              <p className="font-grotesk text-[14px] md:text-[15px] font-medium text-foreground">
                Built for contractors.
              </p>
              <p className="font-grotesk text-[13px] md:text-[14px] text-foreground/60">
                Focused on more jobs.
              </p>
            </div>
          </div>

          <RedButton href="/contact" size="md">
            Get more jobs
          </RedButton>
        </motion.div>
      </div>
    </section>
  );
}
