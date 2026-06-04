"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  LayoutDashboard,
  MonitorSmartphone,
  PhoneIncoming,
  ClipboardCheck,
  Star,
  RefreshCw,
  Megaphone,
  BarChart3,
  Plus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ChapterReveal } from "@/components/ui/ChapterReveal";

type Service = {
  num: string;
  title: string;
  subtext: string;
  bestFor: string;
  icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    num: "01",
    title: "Customer Command System",
    subtext: "Organize Every Lead, Customer, Estimate, and Follow-Up.",
    bestFor:
      "Roofers, builders, remodelers, carpenters, and local service businesses that need a serious contractor CRM without the confusion.",
    icon: LayoutDashboard,
  },
  {
    num: "02",
    title: "Lead Capture Pages",
    subtext: "Turn Website Visitors Into Real Opportunities.",
    bestFor:
      "Companies that want stronger lead generation for contractors, better local inquiries, and a clearer path from visitor to booked estimate.",
    icon: MonitorSmartphone,
  },
  {
    num: "03",
    title: "Missed-Call Follow-Up",
    subtext: "Stop Letting Missed Calls Turn Into Lost Jobs.",
    bestFor:
      "Busy trade businesses, roofing companies, and owner-led shops that cannot answer every call while they are on job sites.",
    icon: PhoneIncoming,
  },
  {
    num: "04",
    title: "Estimate Follow-Up System",
    subtext: "Do Not Let Open Estimates Go Cold.",
    bestFor:
      "Trade companies that send quotes, bids, inspections, proposals, or project estimates and need a cleaner way to keep the conversation moving.",
    icon: ClipboardCheck,
  },
  {
    num: "05",
    title: "Review & Reputation System",
    subtext: "Turn Completed Work Into More Trust.",
    bestFor:
      "Roofers, contractors, construction companies, and local service businesses that want more visible trust in their market.",
    icon: Star,
  },
  {
    num: "06",
    title: "Customer Reactivation",
    subtext: "Bring Old Leads and Past Customers Back Into the Pipeline.",
    bestFor:
      "Established trade companies with customer lists, old inquiries, previous estimates, or past buyers who can be reactivated.",
    icon: RefreshCw,
  },
  {
    num: "07",
    title: "Paid Campaign Support",
    subtext: "Run Campaigns That Point Toward Booked Work.",
    bestFor:
      "Businesses ready to use paid traffic with a system behind it instead of sending prospects into a dead end.",
    icon: Megaphone,
  },
  {
    num: "08",
    title: "Reporting & Visibility",
    subtext: "Know Where the Money Is Coming From.",
    bestFor:
      "Growth-focused operators who want visibility, control, and cleaner decision-making.",
    icon: BarChart3,
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ServiceCard({
  service,
  index,
  open,
  onToggle,
}: {
  service: Service;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const Icon = service.icon;

  // ── Bleed hover state ────────────────────────────────────────
  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}% ${my}%, rgba(255,255,255,0.12), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
    setHovered(true);
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
    setHovered(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.1 + (index % 4) * 0.07, ease: EASE }}
      whileHover={{ y: -6 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      data-cursor-theme={hovered ? "light" : undefined}
      className={`service-card group/c relative bg-surface border transition-colors duration-500 overflow-hidden flex flex-col ${
        hovered ? "border-accent" : "border-muted/20"
      }`}
    >
      {/* Color-bleed reveal — clip-path circle expands from cursor origin */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-accent pointer-events-none"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{
          clipPath: hovered
            ? `circle(160% at ${origin.x}% ${origin.y}%)`
            : `circle(0% at ${origin.x}% ${origin.y}%)`,
        }}
        transition={{ duration: 0.7, ease: EASE }}
      />

      {/* Cursor-tracked spotlight */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/c:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight, mixBlendMode: "overlay" }}
      />

      {/* Diagonal hatch overlay */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04] group-hover/c:opacity-[0.10] transition-opacity duration-500"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor, currentColor 1px, transparent 1px, transparent 20px)",
        }}
      />

      {/* HUGE number watermark — flips colour on hover for contrast against red */}
      <span
        aria-hidden
        className={`pointer-events-none select-none absolute -bottom-6 -right-2 font-display text-[8rem] md:text-[10rem] leading-[0.8] tracking-tighter transition-colors duration-500 ${
          hovered ? "text-white/15" : "text-foreground/[0.04]"
        }`}
      >
        {service.num}
      </span>

      {/* Card body */}
      <div className="relative z-10 p-6 md:p-7 flex-1 flex flex-col">
        {/* Top row: number + icon */}
        <div className="flex items-start justify-between mb-6">
          <span
            className={`font-mono text-[10px] tracking-[0.3em] uppercase transition-colors duration-500 ${
              hovered ? "text-white" : "text-foreground/45"
            }`}
          >
            / Service · {service.num}
          </span>
          <motion.div
            animate={{
              rotate: hovered ? -10 : 0,
              scale: hovered ? 1.1 : 1,
            }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
            className={`flex items-center justify-center w-10 h-10 border transition-colors duration-500 ${
              hovered
                ? "bg-white/15 border-white/40 text-white"
                : "bg-accent/10 border-accent/20 text-accent"
            }`}
          >
            <Icon
              aria-hidden
              className="w-5 h-5"
              strokeWidth={1.75}
            />
          </motion.div>
        </div>

        {/* Title */}
        <h3
          className={`font-display text-2xl md:text-[1.75rem] uppercase leading-[1] tracking-wide transition-colors duration-500 ${
            hovered ? "text-white" : "text-foreground"
          }`}
        >
          {service.title}
        </h3>

        {/* Subtext */}
        <p
          className={`mt-3 font-grotesk text-[14px] md:text-[15px] leading-relaxed transition-colors duration-500 ${
            hovered ? "text-white/90" : "text-foreground/65"
          }`}
        >
          {service.subtext}
        </p>

        {/* Toggle "Best For" */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`bestfor-${service.num}`}
          className={`mt-auto pt-6 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 border-t ${
            hovered
              ? "text-white border-white/30"
              : "text-foreground/55 border-foreground/10 hover:text-accent"
          }`}
        >
          <span className="flex items-center gap-2">
            {open ? "Hide" : "Best For"}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className={`inline-flex items-center justify-center w-6 h-6 border transition-colors duration-300 ${
              hovered
                ? "border-white/50 bg-white/15 text-white"
                : open
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-foreground/30 text-foreground/55"
            }`}
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          </motion.span>
        </button>

        {/* Best For dropdown */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`bestfor-${service.num}`}
              key="dropdown"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden"
            >
              <div
                className={`mt-4 pt-4 border-t transition-colors duration-500 ${
                  hovered ? "border-white/30" : "border-accent/30"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-[0.3em] uppercase mb-2 transition-colors duration-500 ${
                    hovered ? "text-white" : "text-accent"
                  }`}
                >
                  Built for:
                </span>
                <p
                  className={`font-grotesk text-[13.5px] md:text-[14px] leading-relaxed transition-colors duration-500 ${
                    hovered ? "text-white/95" : "text-foreground/75"
                  }`}
                >
                  {service.bestFor}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom rule — wipes across on hover. Switches to white on red bg. */}
      <span
        aria-hidden
        className={`absolute bottom-0 left-0 h-[2px] transition-all duration-700 ease-out ${
          hovered ? "w-full bg-white" : "w-0 bg-accent"
        }`}
      />
    </motion.article>
  );
}

export function ServicesAutomated() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="services-automated"
      aria-labelledby="services-automated-heading"
      className="relative px-6 md:px-10 py-24 md:py-32 border-t border-foreground/10 overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03] text-foreground pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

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
              <span className="w-8 h-px bg-accent" />/ The Eight Services
            </motion.span>

            <h2
              id="services-automated-heading"
              className="font-display text-5xl md:text-7xl xl:text-[5.5rem] leading-[0.95] uppercase mt-4 max-w-4xl tracking-wide"
            >
              <ChapterReveal text="Services Automated" className="block overflow-hidden" />
              <ChapterReveal
                text="for You to Win"
                delay={0.25}
                className="block overflow-hidden"
              />
              <ChapterReveal
                text="In Business."
                delay={0.5}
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
            Eight productized systems built for American trade businesses.
            Tap any card to see who it&apos;s built for.
          </motion.p>
        </div>

        {/* Grid — 4 cols xl, 2 cols md, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard
              key={s.num}
              service={s}
              index={i}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
