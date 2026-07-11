"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, LifeBuoy } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

type Step = {
  number: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We map your goals, users and constraints. The output is a tight product brief and a de-risked roadmap.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "UX flows, prototypes and a polished UI system — validated before a single line of code is written.",
    Icon: PenTool,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Senior engineers build in two-week sprints with weekly demos, shared branches and full visibility.",
    Icon: Code2,
  },
  {
    number: "04",
    title: "Deploy",
    description:
      "Production rollout with observability, error budgets and a launch playbook tailored to your team.",
    Icon: Rocket,
  },
  {
    number: "05",
    title: "Support",
    description:
      "Ongoing maintenance, performance tuning and a roadmap partner for what to ship next.",
    Icon: LifeBuoy,
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Our process"
          title={
            <>
              A predictable path from <span className="gradient-text">idea to production</span>
            </>
          }
          description="Five battle-tested phases that turn ambitious ideas into shipped software — without the chaos."
        />

        <div className="relative mt-12 sm:mt-16">
          {/* Vertical timeline line for mobile, horizontal for desktop.
              On desktop we sit it exactly at the icon centers (top-6 + half of h-12 = 36px)
              and constrain its width so it spans icon-to-icon, not edge-to-edge. */}
          <div
            aria-hidden
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-orange-500/40 via-white/10 to-transparent lg:left-[10%] lg:right-[10%] lg:top-[48px] lg:h-px lg:bg-gradient-to-r lg:from-orange-500/40 lg:via-white/10 lg:to-transparent"
          />

          <ol className="relative grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-16 lg:pl-0 lg:pt-24"
              >
                {/* Node — sits above the line, centered horizontally in its column */}
                <div className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-[#0d0d0f] text-orange-300 shadow-[0_0_30px_-8px_rgba(255,106,0,0.5)] lg:left-1/2 lg:top-6 lg:-translate-x-1/2">
                  <step.Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                <div className="relative z-10 lg:text-center">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
                    Step {step.number}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 lg:max-w-[16rem] lg:mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
