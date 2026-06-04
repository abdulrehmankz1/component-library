"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FAQItem = {
  num: string;
  q: string;
  a: string;
};

const ITEMS: FAQItem[] = [
  {
    num: "01",
    q: "Are these events free?",
    a: "Some events may be free, while private workshops or advanced briefings may require approval, registration, or payment. Each event card will clearly state the format.",
  },
  {
    num: "02",
    q: "Are these political events?",
    a: "No. Agency 1776 events are business-focused. The brand serves America First operators, but the events are built around business systems, growth, follow-up, and operational discipline.",
  },
  {
    num: "03",
    q: "Who can attend these events?",
    a: "Owners, operators, managers, and decision-makers from trade businesses, local service companies, construction teams, roofing companies, and Main Street businesses.",
  },
  {
    num: "04",
    q: "Will pricing be discussed?",
    a: "Some events may explain service tiers and next steps. Exact recommendations depend on the business stage, goals, and current system.",
  },
  {
    num: "05",
    q: "Can Agency 1776 host a private briefing for our team?",
    a: "Yes. Private briefings can be used for owners, partners, or leadership teams that want a direct walkthrough of what needs to be fixed.",
  },
  {
    num: "06",
    q: "What happens after I register?",
    a: "You will receive event details, location or access information, and any next steps needed before the session.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<string | null>("01");

  return (
    <section className="relative overflow-hidden border-t border-foreground/10 px-6 md:px-10 py-24 md:py-32 bg-surface/30">
      {/* Subtle radial accent wash */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 100% 0%, rgb(var(--color-accent) / 0.06) 0%, transparent 55%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Header column */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <span className="font-label uppercase text-[11px] tracking-[0.3em] text-accent">
              / FAQ
            </span>
            <h2 className="mt-5 font-display uppercase leading-[0.9] text-4xl md:text-6xl tracking-brutal">
              Asked
              <br />
              &amp; Answered.
            </h2>
            <p className="mt-7 max-w-sm font-grotesk text-[14px] text-foreground/65 leading-relaxed">
              Quick answers about format, audience, pricing, and what happens
              after you register.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45">
              <span className="w-8 h-px bg-accent" />
              {String(ITEMS.length).padStart(2, "0")} questions
            </div>
          </div>

          {/* Items column */}
          <ul className="lg:col-span-8 border-t border-foreground/15">
            {ITEMS.map((item) => (
              <FAQRow
                key={item.num}
                item={item}
                isOpen={open === item.num}
                onToggle={() => setOpen(open === item.num ? null : item.num)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FAQRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="group/q relative border-b border-foreground/15">
      {/* Left accent bar — visible when open */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{
          scaleY: isOpen ? 1 : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: EASE }}
        style={{ transformOrigin: "top" }}
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent"
      />

      {/* Subtle bg fill that wipes in on hover */}
      <span
        aria-hidden
        className="absolute inset-0 bg-accent/[0.04] origin-left scale-x-0 group-hover/q:scale-x-100 transition-transform duration-500 ease-out pointer-events-none"
      />

      <button
        type="button"
        onClick={onToggle}
        data-cursor="hover"
        aria-expanded={isOpen}
        className="relative w-full flex items-start gap-5 md:gap-8 py-7 md:py-8 pl-5 md:pl-7 pr-2 text-left"
      >
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.3em] tabular-nums pt-1.5 transition-colors duration-300 ${
            isOpen ? "text-accent" : "text-foreground/40 group-hover/q:text-foreground/65"
          }`}
        >
          {item.num}
        </span>
        <span
          className={`flex-1 font-display uppercase text-2xl md:text-3xl lg:text-[2.25rem] leading-[1.05] tracking-wide transition-colors duration-300 ${
            isOpen ? "text-foreground" : "text-foreground/75 group-hover/q:text-foreground"
          }`}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`shrink-0 mt-1.5 inline-flex items-center justify-center w-9 h-9 border transition-colors duration-300 ${
            isOpen
              ? "border-accent bg-accent text-white"
              : "border-muted/45 text-foreground/55 group-hover/q:border-accent group-hover/q:text-accent"
          }`}
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative overflow-hidden"
          >
            <div className="pl-5 md:pl-7 pr-12 md:pr-20 pb-8">
              <div className="pl-[3.5rem] md:pl-[4.5rem]">
                <p className="font-grotesk text-[14px] md:text-[15px] text-foreground/75 leading-relaxed max-w-2xl">
                  {item.a}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
