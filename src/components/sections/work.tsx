"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, BarChart3, Workflow } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

type Project = {
  title: string;
  description: string;
  category: string;
  stack: string[];
  Visual: React.ComponentType;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    title: "Helix — AI Copilot for Sales",
    description:
      "Multi-tenant SaaS that turns a sales playbook into an autonomous copilot, with RAG over CRM data and human-in-the-loop reviews.",
    category: "AI · SaaS",
    stack: ["Next.js", "OpenAI", "Postgres", "Stripe"],
    Visual: HelixVisual,
    accent: "from-orange-500/30 to-amber-500/10",
  },
  {
    title: "Northwind — Logistics Dashboard",
    description:
      "Real-time fleet ops dashboard with 50+ live metrics, anomaly detection and a custom alerting engine.",
    category: "Web · Data",
    stack: ["Next.js", "Python", "WebSockets", "GCP"],
    Visual: NorthwindVisual,
    accent: "from-orange-500/25 to-rose-500/10",
  },
  {
    title: "Ledgerly — Fintech Mobile App",
    description:
      "Cross-platform consumer finance app with biometric auth, smart budgets and instant transaction insights.",
    category: "Mobile · Fintech",
    stack: ["React Native", "Node.js", "Postgres", "AWS"],
    Visual: LedgerlyVisual,
    accent: "from-orange-500/20 to-yellow-500/10",
  },
];

export function Work() {
  return (
    <section id="work" className="relative py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Selected work"
          title={
            <>
              Projects we&apos;re <span className="gradient-text">proud to ship</span>
            </>
          }
          description="A small sampling of recent builds across AI, fintech and enterprise software."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] transition-all duration-500 hover:-translate-y-1 hover:border-orange-500/30"
    >
      <div
        className={`relative aspect-[5/4] overflow-hidden bg-gradient-to-br ${project.accent}`}
      >
        <div className="absolute inset-0 bg-grid-sm opacity-50" />
        <project.Visual />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0b] to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-300">
          {project.category}
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/70"
            >
              {s}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-orange-300"
        >
          View Project
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </button>
      </div>
    </motion.article>
  );
}

/* ----------------- Visual placeholders ----------------- */

function HelixVisual() {
  return (
    <div className="relative h-full w-full p-6">
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-44 w-44">
          <div className="absolute inset-0 rounded-full border border-orange-400/30" />
          <div className="absolute inset-4 rounded-full border border-orange-400/40" />
          <div className="absolute inset-8 rounded-full border border-orange-400/50" />
          <div className="absolute inset-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-[0_0_50px_15px_rgba(255,106,0,0.5)]" />
          <Sparkles className="absolute inset-0 m-auto h-6 w-6 text-white" />
        </div>
      </div>
      <div className="absolute left-6 top-6 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
        helix.ai
      </div>
      <div className="absolute right-6 bottom-6 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
        ↑ 42% win-rate
      </div>
    </div>
  );
}

function NorthwindVisual() {
  return (
    <div className="relative h-full w-full p-6">
      <div className="flex h-full flex-col gap-2 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/40">
          <span>Fleet ops</span>
          <span>Live</span>
        </div>
        <div className="flex items-end gap-1.5">
          {[40, 65, 50, 78, 62, 90, 70, 88, 60, 95, 80, 72].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-orange-500/30 to-orange-300"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between text-[11px] text-white/55">
          <span className="inline-flex items-center gap-1">
            <BarChart3 className="h-3 w-3" /> 1,284 active
          </span>
          <span className="text-orange-300">+8.4%</span>
        </div>
      </div>
    </div>
  );
}

function LedgerlyVisual() {
  return (
    <div className="relative h-full w-full p-6">
      <div className="absolute left-1/2 top-1/2 h-56 w-32 -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] border border-white/15 bg-gradient-to-b from-[#161618] to-[#0c0c0d] p-3 shadow-2xl">
        <div className="mb-2 flex items-center justify-between text-[9px] text-white/55">
          <span>Ledgerly</span>
          <span>•••</span>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 p-2.5 text-[10px] text-white">
          <div className="opacity-80">Balance</div>
          <div className="text-base font-semibold">$12,480.32</div>
        </div>
        <ul className="mt-2 space-y-1.5">
          {[
            { label: "Spotify", v: "-$9.99" },
            { label: "Stripe", v: "+$2,300" },
            { label: "Uber", v: "-$18.40" },
          ].map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between text-[10px] text-white/70"
            >
              <span className="inline-flex items-center gap-1.5">
                <Workflow className="h-2.5 w-2.5" /> {row.label}
              </span>
              <span
                className={
                  row.v.startsWith("+") ? "text-orange-300" : "text-white/55"
                }
              >
                {row.v}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}