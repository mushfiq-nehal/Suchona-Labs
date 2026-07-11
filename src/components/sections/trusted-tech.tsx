"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiAnthropic,
  SiClaude,
  SiGooglecloud,
  SiMicrosoftazure,
} from "@/components/shared/tech-icons";

type Tech = {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const STACK: Tech[] = [
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "React", Icon: SiReact },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Python", Icon: SiPython },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Docker", Icon: SiDocker },
  { name: "Claude", Icon: SiClaude },
  { name: "Anthropic", Icon: SiAnthropic },
  { name: "Google Cloud", Icon: SiGooglecloud },
  { name: "Azure", Icon: SiMicrosoftazure },
];



export function TrustedTech() {
  return (
    <section
      aria-label="Trusted technologies"
      className="relative border-y border-white/[0.06] bg-black/40 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.32em] text-white/45">
          Powered by the modern stack we trust
        </p>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6 md:gap-4 lg:grid-cols-6 xl:grid-cols-11">
          {STACK.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/30 hover:bg-orange-500/[0.06] hover:shadow-[0_10px_30px_-12px_rgba(255,106,0,0.4)]"
            >
              <tech.Icon className="h-7 w-7 text-white/85 transition-colors group-hover:text-orange-300" />
              <span className="text-[11px] font-medium tracking-tight text-white/65 group-hover:text-white">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
