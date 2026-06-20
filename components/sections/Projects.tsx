"use client";

import { motion } from "framer-motion";
import { featuredProjects, labProjects, type Project } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span
          key={s}
          className="rounded-md border border-fg/10 bg-fg/[0.04] px-2 py-1 font-mono text-[11px] text-muted"
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function LinkPill({
  href,
  label,
  primary,
}: {
  href: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
        primary
          ? "bg-fg text-obsidian hover:bg-teal"
          : "border border-fg/15 text-fg hover:border-teal/40 hover:text-teal"
      }`}
    >
      {label}
      <span aria-hidden>↗</span>
    </a>
  );
}

function Flagship({ p, index }: { p: Project; index: number }) {
  return (
    <GlassCard tilt className="p-7 sm:p-9">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-teal/40 bg-teal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-teal">
              Flagship
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              {p.category} · {p.year}
            </span>
          </div>

          <h3 className="mt-5 font-display text-4xl font-semibold leading-tight text-fg sm:text-5xl">
            {p.title}
          </h3>
          <p className="mt-2 text-lg text-muted">{p.subtitle}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{p.blurb}</p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-snug text-fg/85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-teal to-accent" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Stack items={p.stack} />
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {p.links.live && (
              <LinkPill href={p.links.live} label="Live demo" primary />
            )}
            {p.links.github && <LinkPill href={p.links.github} label="Source" />}
          </div>
        </div>

        {/* Right rail */}
        <div className="flex flex-col justify-between gap-6 border-fg/10 lg:border-l lg:pl-8">
          <span className="font-display text-7xl font-semibold text-fg/8">
            0{index + 1}
          </span>
          <div className="space-y-3">
            {p.metrics?.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-fg/10 bg-fg/[0.03] px-4 py-3"
              >
                <p className="font-display text-2xl font-semibold text-aurora">
                  {m.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function FeatureCard({ p }: { p: Project }) {
  return (
    <GlassCard tilt className="flex h-full flex-col p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          {p.category}
        </span>
        <span className="font-mono text-[11px] text-faint">{p.year}</span>
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold text-fg">
        {p.title}
      </h3>
      <p className="mt-1 text-sm text-teal">{p.subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{p.blurb}</p>

      <ul className="mt-5 space-y-2">
        {p.highlights.slice(0, 3).map((h) => (
          <li key={h} className="flex gap-2 text-[13px] leading-snug text-fg/80">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Stack items={p.stack.slice(0, 6)} />
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {p.links.live && <LinkPill href={p.links.live} label="Live" primary />}
        {p.links.github && <LinkPill href={p.links.github} label="Source" />}
      </div>
    </GlassCard>
  );
}

function LabCard({ p }: { p: Project }) {
  return (
    <GlassCard className="flex h-full flex-col p-6">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">
        {p.category}
      </span>
      <h4 className="mt-3 font-display text-xl font-semibold text-fg">
        {p.title}
      </h4>
      <p className="mt-1 text-[13px] text-muted">{p.subtitle}</p>
      <p className="mt-3 text-[13px] leading-relaxed text-muted">{p.blurb}</p>
      <div className="mt-auto pt-5">
        <Stack items={p.stack} />
      </div>
    </GlassCard>
  );
}

export default function Projects() {
  const [flagshipA, featureB, featureC] = featuredProjects;

  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Products, not"
          accent="prototypes."
          description="Real systems, designed and deployed end to end. Two flagship builds lead the way."
        />

        <div className="mt-14 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Flagship p={flagshipA} index={0} />
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[featureB, featureC].map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <FeatureCard p={p} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lab / AI-ML */}
        <div className="mt-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="eyebrow">From the lab</span>
            <span className="hairline flex-1" />
            <span className="font-mono text-[11px] text-faint">
              AI / ML experiments
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {labProjects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <LabCard p={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
