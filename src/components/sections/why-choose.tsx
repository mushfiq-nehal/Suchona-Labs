"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Scaling,
  Cpu,
  Sparkles,
  MessagesSquare,
  Handshake,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

type Reason = {
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
};

const REASONS: Reason[] = [
  {
    title: "Fast Delivery",
    description:
      "Senior engineering from day one. Ship the first production build in under four weeks.",
    Icon: Zap,
  },
  {
    title: "Scalable Architecture",
    description:
      "Event-driven, multi-tenant systems designed to grow from MVP to millions of users without rewrites.",
    Icon: Scaling,
  },
  {
    title: "Modern Tech Stack",
    description:
      "TypeScript, Next.js, Python, PostgreSQL and vector databases — instruments we'd pick again tomorrow.",
    Icon: Cpu,
  },
  {
    title: "AI Expertise",
    description:
      "Deep experience shipping LLM features: copilots, retrieval, evals, guardrails and cost-aware inference.",
    Icon: Sparkles,
  },
  {
    title: "Transparent Communication",
    description:
      "Async-first updates, weekly demos and a shared roadmap — so you always know what's shipping next.",
    Icon: MessagesSquare,
  },
  {
    title: "Long-Term Partnership",
    description:
      "Many of our clients have been with us for 3+ years — across launches, pivots and funding rounds.",
    Icon: Handshake,
  },
];

export function WhyChoose() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Why Suchona Labs"
          title={
            <>
              Built like a product team. <span className="gradient-text">Run like a partner.</span>
            </>
          }
          description="A boutique software studio with the depth of a large agency and the responsiveness of an in-house team."
        />

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/30 hover:bg-orange-500/[0.04]"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-500/25 to-orange-500/[0.05] text-orange-300 ring-1 ring-orange-500/20">
                <r.Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-base font-semibold tracking-tight text-white">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                  {r.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

