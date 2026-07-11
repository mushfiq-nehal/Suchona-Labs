"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Send, User, MailPlus } from "lucide-react";
import { Button } from "@/components/shared/button";

export function Cta() {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");

  const canSubmit = name.trim() && phone.trim() && email.trim();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;

    const subject = encodeURIComponent(
      `Consultation request from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Suchona Labs team,\n\nI'd like to book a free consultation.\n\n` +
        `Name: ${name.trim()}\n` +
        `Phone: ${phone.trim()}\n` +
        `Email: ${email.trim()}\n\n` +
        `Looking forward to hearing from you.\n\nThanks,` +
        `\n${name.trim()}`
    );

    window.location.href = `mailto:hello@suchonalabs.tech?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative px-5 pb-20 pt-4 sm:pb-32">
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
              Let&apos;s build something{" "}
              <span className="gradient-text">amazing together.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base text-white/65 sm:text-lg">
              Fill in the form and we&apos;ll get back to you within one business
              day with next steps, rough scope and a senior team that fits.
            </p>

            {/* Consultation form */}
            <form
              onSubmit={handleSubmit}
              className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <Field
                label="Your name"
                icon={<User className="h-4 w-4" strokeWidth={2} />}
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(v) => setName(v)}
                autoComplete="name"
                required
              />
              <Field
                label="Your phone"
                icon={<Phone className="h-4 w-4" strokeWidth={2} />}
                name="phone"
                type="tel"
                placeholder="+880 1XXX XXX XXX"
                value={phone}
                onChange={(v) => setPhone(v)}
                autoComplete="tel"
                required
              />
              <Field
                label="Your email"
                icon={<Mail className="h-4 w-4" strokeWidth={2} />}
                name="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(v) => setEmail(v)}
                autoComplete="email"
                required
                className="sm:col-span-2"
              />

              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  size="lg"
                  showArrow
                  className="w-full sm:w-auto"
                  disabled={!canSubmit}
                  aria-disabled={!canSubmit}
                >
                  <Send className="h-4 w-4" strokeWidth={2.25} />
                  Book Consultency
                </Button>
              </div>
            </form>

            {/* Alternative contact options */}
            <div className="mt-12 grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-8 sm:grid-cols-2">
              <ContactCard
                icon={<MailPlus className="h-4 w-4" strokeWidth={2} />}
                label="Email us"
                value="hello@suchonalabs.tech"
                href="mailto:hello@suchonalabs.tech"
              />
              <ContactCard
                icon={<Phone className="h-4 w-4" strokeWidth={2} />}
                label="Call us"
                value="+880 1626 041 464"
                href="tel:+8801626041464"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  icon,
  name,
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
  required,
  className,
}: {
  label: string;
  icon: React.ReactNode;
  name: string;
  type: "text" | "email" | "tel";
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`group flex flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
        {label}
      </span>
      <span className="relative flex items-center">
        <span className="pointer-events-none absolute left-4 text-white/45 transition-colors group-focus-within:text-orange-400">
          {icon}
        </span>
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required={required}
          className="h-12 w-full rounded-full border border-white/[0.08] bg-white/[0.03] pl-11 pr-4 text-[15px] text-white placeholder:text-white/35 outline-none transition-all focus:border-orange-500/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-orange-500/30"
        />
      </span>
    </label>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-orange-500/30 hover:bg-white/[0.05]"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-300 transition-colors group-hover:text-orange-200">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
          {label}
        </span>
        <span className="mt-0.5 inline-flex items-center gap-1.5 truncate text-[15px] text-white/85 transition-colors group-hover:text-orange-300">
          {value}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </span>
    </a>
  );
}
