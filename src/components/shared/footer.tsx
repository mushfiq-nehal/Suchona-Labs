"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import { SuchonaMark } from "@/components/shared/suchona-mark";
import {
  BrandXIcon,
  BrandLinkedInIcon,
  BrandGitHubIcon,
} from "@/components/shared/brand-icons";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "AI Development", href: "#services" },
      { label: "Custom Software", href: "#services" },
      { label: "Web Applications", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
      { label: "SaaS Products", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
    ],
  },
  {
    title: "AI",
    links: [
      { label: "LLM Apps", href: "#services" },
      { label: "Agents & RAG", href: "#services" },
      { label: "AI Automation", href: "#services" },
      { label: "Fine-Tuning", href: "#services" },
      { label: "AI Consulting", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Our Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Tech Stack", href: "#" },
      { label: "Case Studies", href: "#work" },
      { label: "Documentation", href: "#" },
      { label: "Open Source", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#070708]">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:grid-cols-6 lg:gap-10">
          <div className="col-span-2 max-w-sm">
            <SuchonaMark style={{ height: "64px" }} />
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              Suchona Labs is a software development agency helping startups
              and enterprises build modern AI-powered digital products.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href="mailto:hello@suchonalabs.tech"
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-orange-300"
              >
                <Mail className="h-4 w-4" />
                hello@suchonalabs.tech
              </a>
              <a
                href="https://www.suchonalabs.tech"
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-orange-300"
              >
                <Globe className="h-4 w-4" />
                www.suchonalabs.tech
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[
                { Icon: BrandXIcon, label: "X (Twitter)" },
                { Icon: BrandLinkedInIcon, label: "LinkedIn" },
                { Icon: BrandGitHubIcon, label: "GitHub" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all hover:-translate-y-0.5 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-300">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-white/45 sm:mt-14 sm:flex-row sm:items-center sm:gap-4 sm:pt-8">
          <p>© 2026 Suchona Labs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms of Service
            </Link>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
