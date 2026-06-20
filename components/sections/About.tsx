"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about, education, experience } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="An engineer who"
          accent="finishes."
          description={about.intro}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left — portrait + facts */}
          <Reveal className="space-y-6">
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl glass p-2">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src="/headshot.jpg"
                  alt="Roshan Raj M"
                  fill
                  sizes="(max-width: 1024px) 80vw, 360px"
                  className="object-cover object-top grayscale-[0.35] contrast-[1.05] transition-all duration-700 group-hover:grayscale-0"
                  priority
                />
                {/* duotone aurora wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/40 via-transparent to-teal/10 mix-blend-color opacity-60 transition-opacity duration-700 group-hover:opacity-0" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
              </div>
              <span className="absolute bottom-5 left-5 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/90">
                Bangalore · IN
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl glass">
              {about.facts.map((f) => (
                <div key={f.k} className="px-4 py-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                    {f.k}
                  </dt>
                  <dd className="mt-1 text-sm text-fg">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2">
              {about.languagesSpoken.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-fg/10 bg-fg/5 px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {l}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Right — narrative + education */}
          <div className="space-y-8">
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal as="div" key={i} delay={i}>
                  <p className="text-base leading-relaxed text-muted sm:text-lg">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-teal">
                Education
              </h3>
              <div className="space-y-4">
                {education.map((e) => (
                  <div
                    key={e.school}
                    className="relative border-l border-fg/12 pl-5"
                  >
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="font-display text-lg font-medium text-fg">
                        {e.degree}
                      </p>
                      <span className="font-mono text-[11px] text-faint">
                        {e.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted">{e.school}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-teal/80">
                      {e.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Experience strip */}
        <div className="mt-20">
          <Reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-teal">
              Where I&apos;ve worked
            </h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {experience.map((x, i) => (
              <motion.div
                key={x.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassCard className="h-full p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-semibold text-fg">
                      {x.company}
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm text-teal">{x.role}</p>
                  <p className="mt-1 font-mono text-[11px] text-faint">
                    {x.period}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {x.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
