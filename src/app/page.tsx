import MarqueeTicker from "@/components/sections/MarqueeTicker";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HorizontalCarousel from "@/components/sections/HorizontalCarousel";
import ManifestoGrid from "@/components/sections/ManifestoGrid";
import ReadyCTA from "@/components/sections/ReadyCTA";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { AboutStandard } from "@/components/about/AboutStandard";
import { ServicesAutomated } from "@/components/services/ServicesAutomated";
import { ServicesTiers } from "@/components/services/ServicesTiers";
import { ServicesHowItWorks } from "@/components/services/ServicesHowItWorks";
import { FAQ } from "@/components/events/FAQ";
import { RedButton } from "@/components/ui/RedButton";
import { GhostButton } from "@/components/ui/GhostButton";
import { BleedButton } from "@/components/ui/BleedButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/button";
import { PromptButton } from "@/components/ui/PromptButton";
import { readSource } from "@/lib/source";

/** Build the prompt payload for a section from its source file (path from src/). */
function section(rel: string) {
  return { filename: `src/${rel}`, source: readSource(rel) };
}

/** Small label that marks each component in the showcase, with a "See prompt"
 *  button that hands out the exact code to rebuild that section. */
function Marker({
  id,
  label,
  prompt,
}: {
  id: string;
  label: string;
  prompt?: { filename: string; source: string };
}) {
  return (
    <div
      id={id}
      className="px-6 md:px-10 pt-20 pb-2 max-w-[1600px] mx-auto flex items-center justify-between gap-4"
    >
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/35">
        {label}
      </span>
      {prompt && (
        <PromptButton name={label} filename={prompt.filename} source={prompt.source} />
      )}
    </div>
  );
}

export default function Home() {
  // The "Buttons" showcase isn't a single file — bundle every button source so
  // its prompt can rebuild all of them.
  const buttonsSource = [
    "ui/RedButton.tsx",
    "ui/GhostButton.tsx",
    "ui/BleedButton.tsx",
    "ui/MagneticButton.tsx",
    "ui/button.tsx",
  ]
    .map((f) => `// ── src/components/${f} ──\n${readSource(`components/${f}`)}`)
    .join("\n\n");

  return (
    <main>
      {/* ── Page intro ── */}
      <section className="px-6 md:px-10 pt-28 pb-10 max-w-[1600px] mx-auto">
        <span className="font-label uppercase text-[11px] tracking-[0.3em] text-accent">
          / Component Library
        </span>
        <h1 className="mt-4 font-display text-6xl md:text-8xl uppercase leading-[0.9] tracking-wide">
          Reusable
          <br />
          Sections & Buttons.
        </h1>
        <p className="mt-6 max-w-xl font-grotesk text-[15px] text-foreground/60 leading-relaxed">
          A prototype kit — every section, card, timeline, and button below is a
          drop-in component. Copy any file into a new project. Swap colours
          (the <code className="text-accent">--color-accent</code> token) and the
          data arrays; the layout, animation, and hover effects stay identical.
        </p>
      </section>

      {/* ── Buttons ── */}
      <Marker
        id="buttons"
        label="01 — Buttons (reusable, multiple types)"
        prompt={{ filename: "src/components/ui/*Button.tsx + button.tsx", source: buttonsSource }}
      />
      <section className="px-6 md:px-10 pb-16 max-w-[1600px] mx-auto flex flex-wrap items-center gap-6">
        <RedButton href="#buttons">Primary CTA</RedButton>
        <GhostButton href="#buttons">Secondary CTA</GhostButton>
        <BleedButton href="#buttons" variant="invert" size="md">
          Invert
        </BleedButton>
        <MagneticButton href="#buttons">Magnetic</MagneticButton>
        <MagneticButton href="#buttons" variant="accent">
          Magnetic Accent
        </MagneticButton>
        <Button>Form Button</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </section>

      <Marker id="marquee" label="02 — MarqueeTicker" prompt={section("components/sections/MarqueeTicker.tsx")} />
      <MarqueeTicker />

      <Marker id="services-grid" label="03 — ServicesGrid (home)" prompt={section("components/sections/ServicesGrid.tsx")} />
      <ServicesGrid />

      <Marker id="carousel" label="04 — HorizontalCarousel (home)" prompt={section("components/sections/HorizontalCarousel.tsx")} />
      <HorizontalCarousel />

      <Marker id="manifesto" label="05 — ManifestoGrid (home)" prompt={section("components/sections/ManifestoGrid.tsx")} />
      <ManifestoGrid />

      <Marker id="about-values" label="06 — AboutValues cards" prompt={section("components/about/AboutValues.tsx")} />
      <AboutValues />

      <Marker id="about-timeline" label="07 — AboutTimeline" prompt={section("components/about/AboutTimeline.tsx")} />
      <AboutTimeline />

      <Marker id="about-standard" label="08 — AboutStandard (expand-on-hover slider)" prompt={section("components/about/AboutStandard.tsx")} />
      <AboutStandard />

      <Marker id="services-automated" label="09 — ServicesAutomated cards" prompt={section("components/services/ServicesAutomated.tsx")} />
      <ServicesAutomated />

      <Marker id="services-tiers" label="10 — ServicesTiers ladder" prompt={section("components/services/ServicesTiers.tsx")} />
      <ServicesTiers />

      <Marker id="services-how" label="11 — ServicesHowItWorks timeline" prompt={section("components/services/ServicesHowItWorks.tsx")} />
      <ServicesHowItWorks />

      <Marker id="faq" label="12 — FAQ (events)" prompt={section("components/events/FAQ.tsx")} />
      <FAQ />

      <Marker id="ready-cta" label="13 — ReadyCTA (home)" prompt={section("components/sections/ReadyCTA.tsx")} />
      <ReadyCTA />
    </main>
  );
}
