"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/shared/button";

const headlineEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-24 sm:pt-32 lg:pt-40"
    >
      {/* Background image */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,black,transparent)]">
        <div className="absolute inset-0 gradient-radial-orange animate-gradient" />
      </div>

      {/* Floating orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-10%] top-32 -z-10 h-[420px] w-[420px] rounded-full bg-orange-600/20 blur-[120px] animate-float-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-44 -z-10 h-[360px] w-[360px] rounded-full bg-amber-500/10 blur-[120px] animate-float-slow"
        style={{ animationDelay: "2s" }}
      />

      {/* Hero image — right-side background centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="pointer-events-none absolute right-[-40%] top-[-3%] -z-[5] hidden h-[115%] w-[90%] lg:block"
        aria-hidden
      >
        {/* Glow halo behind the image */}
        <div className="absolute inset-0 -m-16 rounded-full bg-orange-500/25 blur-[140px] animate-float-slow" />
        <div
          className="h-full w-full bg-cover bg-[75%_center] bg-no-repeat"
          style={{
            backgroundImage:
              "url('/ChatGPT%20Image%20Jul%2011,%202026,%2011_55_43%20PM.png')",
          }}
        />
      </motion.div>

      {/* Mobile: smaller hero image above text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative mx-auto -mb-8 h-[336px] w-[384px] sm:h-[408px] sm:w-[456px] lg:hidden"
        aria-hidden
      >
        <div className="absolute inset-0 -m-8 rounded-full bg-orange-500/20 blur-[100px]" />
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/ChatGPT%20Image%20Jul%2011,%202026,%2011_55_43%20PM.png')",
          }}
        />
      </motion.div>

      {/* Faint vignette top + bottom */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black via-black/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 pb-20 sm:pb-28 lg:pb-32">
        <div className="mt-4 text-center lg:max-w-3xl lg:text-left">
          <h1 className="font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[88px]">
            <span className="block">
              <Reveal delay={0.05}>Build</Reveal>
            </span>
            <span className="block">
              <Reveal delay={0.18}>
                <span className="gradient-text">AI Products</span>
              </Reveal>
            </span>
            <span className="block">
              <Reveal delay={0.32}>Beyond Limits.</Reveal>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: headlineEase, delay: 0.45 }}
            className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-white/65 sm:text-lg lg:mx-0"
          >
            Suchona Labs partners with startups and enterprises to design, build
            and scale modern AI-powered web and mobile products — from first
            prototype to production grade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: headlineEase, delay: 0.55 }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button href="#contact" size="lg" variant="primary" showArrow>
              Book a Consultation
            </Button>
            <Button href="#services" size="lg" variant="outline">
              <Play className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
              View Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.22em] text-white/45 lg:justify-start"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]" />
              Available for Q3 — Q4 engagements
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>ISO-ready processes</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>NDA friendly</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-black" />
    </section>
  );
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="inline-block overflow-hidden align-bottom leading-[1.02]">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.95, ease: headlineEase, delay }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}
