"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Globe,
  Smartphone,
  Layers,
  Cloud,
  Palette,
  Plug,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

type Service = {
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  features: string[];
  highlight?: boolean;
};

const SERVICES: Service[] = [
  {
    title: "AI Development",
    description:
      "Production-grade AI features — copilots, agents, RAG, fine-tuning and ML pipelines — engineered for real users.",
    Icon: Brain,
    features: ["LLM Apps", "Agents & RAG", "ML Pipelines"],
    highlight: true,
  },
  {
    title: "Custom Software",
    description:
      "Bespoke platforms and internal tools built around your workflow, with code you actually own.",
    Icon: Code2,
    features: ["Internal Tools", "Workflow Systems", "Custom APIs"],
  },
  {
    title: "Web Applications",
    description:
      "High-performance marketing sites, dashboards and product surfaces that load instantly on any device.",
    Icon: Globe,
    features: ["Next.js", "Dashboards", "Marketing"],
  },
  {
    title: "Mobile Apps",
    description:
      "Native-feeling iOS and Android apps with React Native or Swift — shipped to the stores fast.",
    Icon: Smartphone,
    features: ["iOS & Android", "React Native", "Swift"],
  },
  {
    title: "SaaS Products",
    description:
      "From pricing to multi-tenant architecture and billing, we build SaaS that scales from zero to ARR.",
    Icon: Layers,
    features: ["Multi-tenant", "Billing", "Auth"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Resilient, observable cloud infra on AWS, GCP or Azure — with CI/CD that your team can trust.",
    Icon: Cloud,
    features: ["AWS · GCP · Azure", "Kubernetes", "Observability"],
  },
  {
    title: "UI/UX Design",
    description:
      "Conversion-oriented product design, design systems and prototypes that de-risk engineering work.",
    Icon: Palette,
    features: ["Product Design", "Design Systems", "Prototyping"],
  },
  {
    title: "API Integrations",
    description:
      "Cleanly connect Stripe, OpenAI, HubSpot, Salesforce or any third-party into your stack.",
    Icon: Plug,
    features: ["REST & GraphQL", "Webhooks", "OAuth"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="What we do"
          title={
            <>
              Services built for <span className="gradient-text">modern teams</span>
            </>
          }
          description="From the first prototype to a fully orchestrated AI product, we cover the full engineering surface — under one roof."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: (index % 6) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-6 transition-all duration-500",
        "hover:-translate-y-1 hover:border-orange-500/30 hover:from-orange-500/[0.06] hover:to-orange-500/[0.02]",
        "shadow-card"
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/20 to-orange-500/[0.04] text-orange-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
            service.highlight && "ring-1 ring-orange-500/40"
          )}
        >
          <service.Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <ArrowUpRight
          className="h-5 w-5 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-300"
          strokeWidth={1.75}
        />
      </div>

      <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-white">
        {service.title}
      </h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-white/60">
        {service.description}
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-1.5">
        {service.features.map((f) => (
          <li
            key={f}
            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/65 transition-colors group-hover:border-orange-500/25 group-hover:text-white/85"
          >
            {f}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
