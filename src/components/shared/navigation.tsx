"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { SuchonaMark } from "@/components/shared/suchona-mark";
import { Button } from "@/components/shared/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  {
    label: "Solutions",
    children: [
      { label: "AI Development", href: "#services" },
      { label: "SaaS Platforms", href: "#services" },
      { label: "Web Applications", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
    ],
  },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export function Navigation() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [6, 18]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4"
    >
      <motion.nav
        style={{ backdropFilter: useTransform(blur, (b) => `blur(${b}px)`) }}
        className={cn(
          "flex h-16 w-full max-w-6xl items-center justify-between rounded-full border px-3 transition-all duration-500 sm:h-[72px] sm:px-4",
          scrolled
            ? "border-white/10 bg-black/55 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)]"
            : "border-white/[0.06] bg-black/30"
        )}
      >
        <Link href="#top" className="shrink-0" aria-label="Suchona Labs home">
          <SuchonaMark className="h-9 sm:h-11" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label} className="relative">
              {item.children ? (
                <DropdownLink item={item} />
              ) : (
                <Link
                  href={item.href ?? "#"}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="#contact" variant="primary" size="md" showArrow>
            Book a Call
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </motion.header>
  );
}

function DropdownLink({
  item,
}: {
  item: { label: string; children: { label: string; href: string }[] };
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          strokeWidth={2.5}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-1/2 top-full z-40 mt-3 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f]/95 p-2 shadow-2xl backdrop-blur-xl"
            role="menu"
          >
            {item.children.map((child) => (
              <Link
                key={child.label}
                href={child.href}
                role="menuitem"
                className="block rounded-xl px-3 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 lg:hidden"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-white/10 bg-[#0d0d0f] p-5 shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href ?? "#services"}
                    onClick={onClose}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-3 mb-1 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="block rounded-xl px-3 py-2 text-sm text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Button
                href="#contact"
                variant="primary"
                size="md"
                showArrow
                className="w-full"
                onClick={onClose}
              >
                Book a Call
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
