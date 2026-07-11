"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const ITEMS: Testimonial[] = [
  {
    quote:
      "Suchona Labs delivered our AI copilot in six weeks — and stayed with us through three product pivots. They feel like an extension of our team, not a vendor.",
    name: "Amelia Hart",
    role: "VP Product, Helix AI",
    initials: "AH",
  },
  {
    quote:
      "We've worked with three agencies before. Suchona was the first to push back on our scope and ship something better than we asked for.",
    name: "Daniel Okafor",
    role: "Co-founder, Northwind Logistics",
    initials: "DO",
  },
  {
    quote:
      "Their senior engineers run the project like a product team. Code we still want to work in two years later.",
    name: "Sara Lindqvist",
    role: "CTO, Ledgerly",
    initials: "SL",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Client words"
          title={
            <>
              Loved by <span className="gradient-text">founders & operators</span>
            </>
          }
          description="A few words from the teams we've partnered with."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ITEMS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-500/30"
            >
              <Quote
                className="h-7 w-7 text-orange-500/30 transition-colors group-hover:text-orange-400"
                strokeWidth={1.5}
              />

              <div className="mt-4 flex gap-0.5 text-orange-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>

              <blockquote className="mt-4 text-[15px] leading-relaxed text-white/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-orange-500/30 to-orange-500/5 text-sm font-semibold text-orange-200 ring-1 ring-orange-500/30">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/55">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
