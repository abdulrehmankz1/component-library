"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Flag,
  Zap,
  Target,
  Crown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ChapterReveal } from "@/components/ui/ChapterReveal";
import { RedButton } from "@/components/ui/RedButton";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Tier = {
  title: string;
  tagline: string;
  bullets: string[];
  cta: string;
  ctaHref: string;
  bg: string;
  text: string;
  accent: string;
  icon: LucideIcon;
};

const TIERS: Tier[] = [
  {
    title: "Mainstreet",
    tagline: "Start clean. Capture every lead.",
    bullets: [
      "Core CRM setup",
      "Lead capture forms",
      "Basic follow-up workflows",
    ],
    cta: "Start With Mainstreet",
    ctaHref: "/pricing",
    bg: "#6D5DF5",
    text: "#FFFFFF",
    accent: "#0B0B16",
    icon: Store,
  },
  {
    title: "Patriot",
    tagline: "Build the system that runs your business.",
    bullets: [
      "Full CRM build",
      "Pipeline & estimate tracking",
      "Review & reputation engine",
    ],
    cta: "Build My System",
    ctaHref: "/pricing",
    bg: "#14142A",
    text: "#ECEAF7",
    accent: "#6D5DF5",
    icon: Flag,
  },
  {
    title: "Minuteman",
    tagline: "Scale your lead flow on demand.",
    bullets: [
      "Lead generation campaigns",
      "Automated nurture sequences",
      "Speed-to-lead routing",
    ],
    cta: "Scale My Lead Flow",
    ctaHref: "/pricing",
    bg: "#3B2FB0",
    text: "#ECEAF7",
    accent: "#ECEAF7",
    icon: Zap,
  },
  {
    title: "Musket",
    tagline: "Own your market with full firepower.",
    bullets: [
      "Paid ads",
      "AI",
      "Dashboards",
      "Multi-channel support",
    ],
    cta: "Command My Market",
    ctaHref: "/pricing",
    bg: "#0B0B16",
    text: "#ECEAF7",
    accent: "#6D5DF5",
    icon: Target,
  },
  {
    title: "Command",
    tagline: "By application only. For market leaders.",
    bullets: [
      "Dedicated growth team",
      "Custom build & strategy",
      "Executive reporting",
    ],
    cta: "Apply for Command",
    ctaHref: "/pricing",
    bg: "#ECEAF7",
    text: "#0B0B16",
    accent: "#6D5DF5",
    icon: Crown,
  },
];

export default function HorizontalCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Drive the active index + edge flags from scroll position.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(".campaign-card"),
    );
    if (cards.length === 0) return;

    const sync = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const desired =
          c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
        const snapLeft = Math.max(0, Math.min(maxScroll, desired));
        const d = Math.abs(snapLeft - track.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });
      setActive(bestIdx);
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft < maxScroll - 4);
    };

    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  // Click + drag on desktop.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement;
      if (target.closest("a, button")) return;
      dragging = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.style.cursor = "grabbing";
      track.style.scrollSnapType = "none";
    };
    const onMove = (e: MouseEvent) => {
      if (!dragging) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      track.style.cursor = "";
      track.style.scrollSnapType = "";
    };

    track.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      track.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(".campaign-card"),
    );
    if (cards.length === 0) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const snapLefts = cards.map((c) => {
      const desired =
        c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
      return Math.max(0, Math.min(maxScroll, desired));
    });

    let currentIdx = 0;
    let bestDist = Infinity;
    snapLefts.forEach((s, i) => {
      const d = Math.abs(s - track.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        currentIdx = i;
      }
    });

    const targetIdx = Math.max(
      0,
      Math.min(cards.length - 1, currentIdx + dir),
    );
    if (targetIdx === currentIdx) return;

    track.scrollTo({ left: snapLefts[targetIdx], behavior: "smooth" });
  };

  return (
    <section
      id="campaigns"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        {/* LEFT: tag + heading */}
        <div className="flex-1">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-block font-label uppercase text-[11px] tracking-[0.3em] text-foreground"
          >
            / Choose What Fits Your Business
          </motion.span>
          <h2 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[0.9] uppercase mt-4 max-w-3xl">
            <ChapterReveal
              text="Choose What Fits"
              className="block overflow-hidden"
              margin="0px 0px -10% 0px"
            />
            <ChapterReveal
              text="Your Business."
              delay={0.4}
              className="block overflow-hidden"
              margin="0px 0px -10% 0px"
            />
          </h2>
        </div>

        {/* RIGHT: paragraph + counter */}
        <div className="md:max-w-sm md:text-right flex flex-col md:items-end gap-4">
          <p className="font-grotesk text-[15px] text-foreground/60 leading-relaxed">
            Every business is different. Pick a tier that matches where you
            are now in your business and what help you need next.
          </p>
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            className="font-mono text-xs text-foreground/60 tabular-nums"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(TIERS.length).padStart(2, "0")}
          </motion.span>
        </div>
      </div>

      {/* Horizontal scroll track — native overflow-x with snap. */}
      <div
        ref={trackRef}
        className="mt-12 md:mt-16 flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory px-6 md:px-10 pb-6 md:cursor-grab [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {TIERS.map((c, i) => {
          const Icon = c.icon;
          const isLightBg = c.bg === "#6D5DF5" || c.bg === "#ECEAF7";
          const isAccentRed = c.accent === "#6D5DF5";
          const buttonTextColor = isAccentRed
            ? "#FFFFFF"
            : c.accent === c.text
              ? c.bg
              : c.text;
          return (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              className="campaign-card snap-center shrink-0 w-[82vw] md:w-[42vw] xl:w-[32vw] h-[54vh] md:h-[48vh] relative overflow-hidden border border-foreground/10"
              style={{ background: c.bg, color: c.text }}
              data-cursor="explore"
              data-cursor-theme={isLightBg ? "light" : undefined}
            >
              <Icon
                className="absolute -right-12 -bottom-16 w-[22rem] h-[22rem] opacity-15 pointer-events-none"
                strokeWidth={0.8}
                style={{ color: c.accent }}
              />
              <div className="relative z-10 h-full flex flex-col p-6 md:p-8">
                {/* Top row: tier number + status */}
                <div className="flex items-center justify-between">
                  <span
                    className="font-label uppercase text-[11px] tracking-[0.3em] opacity-70"
                    style={{ color: c.text }}
                  >
                    Tier {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="font-mono text-[11px] opacity-70 flex items-center gap-2"
                    style={{ color: c.text }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ background: c.accent }}
                    />
                    Available
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-4xl md:text-5xl leading-[0.95] uppercase mt-6">
                  {c.title}
                </h3>

                {/* Body */}
                <div
                  className="mt-4 border-t pt-4 flex-1 flex flex-col"
                  style={{ borderColor: `${c.text}33` }}
                >
                  <p
                    className="font-grotesk text-[16px] leading-snug opacity-85 max-w-md"
                    style={{ color: c.text }}
                  >
                    {c.tagline}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {c.bullets.map((b) => (
                      <li
                        key={b}
                        className="font-mono text-[14px] md:text-[14px] uppercase tracking-[0.18em] opacity-70 flex items-center gap-2"
                        style={{ color: c.text }}
                      >
                        <span
                          className="inline-block w-1 h-1"
                          style={{ background: c.accent }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={c.ctaHref}
                    className="mt-auto self-start inline-flex items-center gap-2 font-label uppercase text-[11px] tracking-[0.25em] px-4 py-2.5 transition-colors duration-300"
                    style={{
                      background: c.accent,
                      color: buttonTextColor,
                    }}
                  >
                    {c.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-5">
        {/* Navigation — prev/next arrows with a position counter. */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous tier"
            disabled={!canPrev}
            className="inline-flex w-10 h-10 items-center justify-center border border-foreground/25 text-foreground hover:border-accent hover:text-accent transition-colors duration-300 disabled:opacity-25 disabled:hover:border-foreground/25 disabled:hover:text-foreground disabled:cursor-not-allowed"
            data-cursor="hover"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <span className="font-mono text-xs tabular-nums text-foreground/60">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(TIERS.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next tier"
            disabled={!canNext}
            className="inline-flex w-10 h-10 items-center justify-center border border-foreground/25 text-foreground hover:border-accent hover:text-accent transition-colors duration-300 disabled:opacity-25 disabled:hover:border-foreground/25 disabled:hover:text-foreground disabled:cursor-not-allowed"
            data-cursor="hover"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
        <RedButton href="/pricing" size="md">
          Find My Tier
        </RedButton>
      </div>
    </section>
  );
}
