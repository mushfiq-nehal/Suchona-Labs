"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MailPlus } from "lucide-react";
import { Button } from "@/components/shared/button";

export function Cta() {
  return (
    <section id="contact" className="relative px-5 pb-24 sm:pb-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-[#161616] via-[#0e0e0f] to-[#0a0a0b] p-8 shadow-2xl sm:p-14 lg:p-20"
        >
          {/* Background layers */}
          <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-40" />
          <div className="pointer-events-none absolute inset-0 gradient-radial-orange" />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/30 blur-[100px] animate-pulse-glow"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-amber-500/15 blur-[120px]"
          />

          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_10px_2px_rgba(255,106,0,0.7)]" />
              Ready to start?
            </div>

            <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let's build something{" "}
              <span className="gradient-text">amazing together.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base text-white/65 sm:text-lg">
              Tell us what you're building. We'll come back within one business
              day with next steps, rough scope and a senior team that fits.
            </p>

            <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button href="mailto:hello@suchonalabs.tech" size="lg" showArrow>
                Book a Free Consultation
              </Button>
              <Button href="mailto:hello@suchonalabs.tech?subject=Quote%20request" size="lg" variant="outline">
                <MailPlus className="h-4 w-4" strokeWidth={2} />
                Get a Quote
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.07] pt-8 text-sm text-white/55 sm:grid-cols-3">
              <Item
                label="Email"
                value="hello@suchonalabs.tech"
                href="mailto:hello@suchonalabs.tech"
              />
              <Item label="Web" value="www.suchonalabs.tech" href="#" />
              <Item label="Response time" value="Within 24 hours" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Item({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <span>
      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
        {label}
      </span>
      <span className="mt-1 inline-flex items-center gap-1.5 text-white/80 hover:text-orange-300">
        {value}
        {href && <ArrowRight className="h-3.5 w-3.5" />}
      </span>
    </span>
  );

  return href ? (
    <a href={href} className="block transition-colors">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
