"use client";

import type { ReactNode } from "react";
import { BleedButton } from "@/components/ui/BleedButton";

type Size = "md" | "lg";

type Props = {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  size?: Size;
  className?: string;
  showArrow?: boolean;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

/**
 * THE site-wide secondary / outlined button. Pairs next to `RedButton`.
 *   Rest:  transparent bg, theme-aware foreground text, subtle outline.
 *   Hover: foreground bleed reveal from cursor origin; text flips to bg colour.
 * Backed by `BleedButton variant="ghost"`.
 */
export function GhostButton({
  children,
  href,
  type = "button",
  size = "lg",
  className,
  showArrow = true,
  external,
  onClick,
}: Props) {
  return (
    <BleedButton
      href={href}
      type={type}
      variant="ghost"
      size={size}
      className={className}
      showArrow={showArrow}
      external={external}
      onClick={onClick}
    >
      {children}
    </BleedButton>
  );
}
