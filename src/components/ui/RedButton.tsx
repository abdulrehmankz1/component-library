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
  disabled?: boolean;
};

/**
 * THE site-wide primary / "red" / CTA button.
 *   Rest:  accent background, white text, trailing arrow.
 *   Hover: foreground bleed reveal from cursor origin.
 * Backed by `BleedButton` so it inherits the cursor-tracked circular bleed.
 */
export function RedButton({
  children,
  href,
  type = "button",
  size = "lg",
  className,
  showArrow = true,
  external,
  onClick,
  disabled,
}: Props) {
  return (
    <BleedButton
      href={href}
      type={type}
      variant="accent"
      size={size}
      className={className}
      showArrow={showArrow}
      external={external}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </BleedButton>
  );
}
