"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const marquee = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Supabase",
  "PostgreSQL",
  "Docker",
  "Caddy",
  "YOLOv8",
  "OpenCV",
  "TensorFlow",
  "AWS",
  "JWT",
  "Tailwind",
  "Vite",
];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="A toolkit for"
          accent="shipping."
          description="Comfortable across the stack — from training computer-vision models to provisioning the reverse proxy that serves them."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <GlassCard tilt className="h-full p-6">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-xl font-semibold text-fg">
                    {g.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                    {g.hint}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-fg/10 bg-fg/[0.04] px-2.5 py-1.5 text-[13px] text-muted transition-colors hover:border-teal/40 hover:text-fg"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-fg/8 py-5">
        <div className="flex w-max animate-marquee gap-8 pr-8">
          {[...marquee, ...marquee].map((t, i) => (
            <span
              key={i}
              className="font-display text-2xl font-medium text-fg/25 sm:text-3xl"
            >
              {t}
              <span className="ml-8 text-teal/40">/</span>
            </span>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-obsidian to-transparent" />
      </div>
    </section>
  );
}
