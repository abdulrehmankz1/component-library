"use client";
import { useEffect, useMemo, useState } from "react";
import { Copy, Check, X, Sparkles } from "lucide-react";

/** Instruction header prepended to every prompt so a paste into Claude rebuilds
 *  the section verbatim — no redesign, no "improvements". */
const INSTRUCTION = `You are an expert Next.js (App Router) + TypeScript + Tailwind CSS developer.
Recreate the component below EXACTLY as written — identical structure, class names, data, copy, animations and behaviour. Do not rename, simplify, restyle, or "improve" anything; the output must be the same component.

Assumed stack (already installed): Tailwind with custom design tokens (background, surface, foreground, muted, accent, accentDeep, rule), framer-motion, gsap + ScrollTrigger, and lucide-react. Keep all imports as-is.`;

type Props = {
  /** Human label for the modal header (e.g. the section name). */
  name: string;
  /** Path shown in the header (e.g. "src/components/sections/MarqueeTicker.tsx"). */
  filename: string;
  /** Raw component source to embed in the prompt. */
  source: string;
};

/**
 * "See prompt" pill that opens a modal with a ready-to-copy prompt for
 * reproducing the adjacent section exactly. Copy → paste into Claude → same
 * component, nothing changed.
 */
export function PromptButton({ name, filename, source }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(
    () => `${INSTRUCTION}\n\nFile: ${filename}\n\n\`\`\`tsx\n${source}\n\`\`\`\n`,
    [filename, source],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Fallback for non-secure contexts.
      const ta = document.createElement("textarea");
      ta.value = prompt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor="hover"
        className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-black shadow-sm transition-colors hover:bg-white/90"
      >
        <Sparkles size={12} className="opacity-80 group-hover:opacity-100" />
        See prompt
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Prompt for ${name}`}
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

          <div
            className="relative z-10 flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-rule bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-grotesk text-sm text-foreground">{name}</p>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                  {filename}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={copy}
                  data-cursor="hover"
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check size={13} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy prompt
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  data-cursor="hover"
                  className="rounded-md p-1.5 text-foreground/50 transition-colors hover:text-foreground"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <pre className="m-0 flex-1 overflow-auto whitespace-pre px-5 py-4 font-mono text-[12px] leading-relaxed text-foreground/85">
              {prompt}
            </pre>
          </div>
        </div>
      )}
    </>
  );
}
