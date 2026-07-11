"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-[#ff8a3d] via-[#ff6a00] to-[#cc4400] text-white shadow-[0_8px_30px_-12px_rgba(255,106,0,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(255,106,0,0.9)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-black hover:bg-white/90 hover:-translate-y-0.5 shadow-[0_8px_30px_-12px_rgba(255,255,255,0.4)]",
  outline:
    "border border-white/15 bg-white/[0.03] text-white backdrop-blur hover:bg-white/[0.07] hover:border-white/25",
  ghost: "text-white/80 hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  showArrow?: boolean;
};

type AsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href"> & {
    href: string;
  };

export type ButtonProps = AsButton | AsLink;

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = "primary",
      size = "md",
      className,
      children,
      showArrow,
      ...rest
    } = props as CommonProps & Record<string, unknown>;

    const cls = cn(
      base,
      variants[variant as ButtonVariant],
      sizes[size as ButtonSize],
      className
    );

    const content = (
      <>
        {variant === "primary" && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
        )}
        <span className="relative inline-flex items-center gap-2">
          {children}
          {showArrow && (
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={2.25}
            />
          )}
        </span>
      </>
    );

    if ("href" in props && props.href) {
      const { href, ...anchorRest } = rest as { href: string } & Record<
        string,
        unknown
      >;
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={cls}
          {...(anchorRest as object)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cls}
        {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);
