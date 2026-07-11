import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type SuchonaMarkProps = {
  className?: string;
  withWordmark?: boolean;
  /**
   * Visual height of the rendered logo in Tailwind classes.
   * Defaults to `lg` (`h-16`).
   * Ignored if `style.height` is set.
   */
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  /**
   * Inline style passthrough — useful for setting an exact pixel height
   * that overrides the size preset (e.g. "44px" in a compact navbar).
   */
  style?: React.CSSProperties;
};

/**
 * Brand mark for Suchona Labs.
 * Uses the official PNG logos from /public.
 *
 * - `withWordmark` (default) renders the full lockup using /logo-with-text.png (1500x344)
 * - Otherwise renders the icon-only mark using /just-logo.png (2000x2000, square)
 */
const SIZE_TO_CLASS = {
  sm: "h-10",
  md: "h-14",
  lg: "h-16",
  xl: "h-24",
  "2xl": "h-28",
} as const;

export function SuchonaMark({
  className,
  withWordmark = true,
  size = "lg",
  style,
}: SuchonaMarkProps) {
  const sizeClass = SIZE_TO_CLASS[size];
  const combinedStyle: React.CSSProperties = {
    width: "auto",
    ...style,
  };

  if (!withWordmark) {
    return (
      <Image
        src="/just-logo.png"
        alt="Suchona Labs"
        width={2000}
        height={2000}
        className={cn("w-auto shrink-0 select-none", sizeClass, className)}
        style={combinedStyle}
        priority
      />
    );
  }

  return (
    <Image
      src="/logo-with-text.png"
      alt="Suchona Labs"
      width={1500}
      height={344}
      className={cn("w-auto shrink-0 select-none", sizeClass, className)}
      style={combinedStyle}
      priority
    />
  );
}
