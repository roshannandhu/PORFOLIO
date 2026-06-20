"use client";

import { motion, type Variants } from "framer-motion";
import { profile, heroStats } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";

const line: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.12 },
  }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.6 + i * 0.1 },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-20 pt-32 sm:px-10">
      <div className="mx-auto w-full max-w-6xl">
        {/* Eyebrow */}
        <motion.div
          variants={fade}
          custom={0}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Open to opportunities
            </span>
          </span>
          <span className="eyebrow">{profile.role}</span>
        </motion.div>

        {/* Name */}
        <h1 className="mt-7 text-[clamp(3rem,11vw,9.5rem)] font-semibold leading-[0.92]">
          <span className="block overflow-hidden">
            <motion.span
              variants={line}
              custom={0}
              initial="hidden"
              animate="visible"
              className="block"
            >
              Roshan
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              variants={line}
              custom={1}
              initial="hidden"
              animate="visible"
              className="block text-aurora animate-aurora"
            >
              Raj M
            </motion.span>
          </span>
        </h1>

        {/* Tagline */}
        <motion.p
          variants={fade}
          custom={1}
          initial="hidden"
          animate="visible"
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          {profile.tagline} Full-stack systems and applied AI/ML — from{" "}
          <span className="text-fg">first commit</span> to{" "}
          <span className="text-fg">production deploy</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fade}
          custom={2}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <MagneticButton href="#work">
            View my work
            <span aria-hidden>→</span>
          </MagneticButton>
          <MagneticButton
            href={profile.resume}
            variant="ghost"
            target="_blank"
            rel="noopener"
          >
            <span aria-hidden>↓</span> Résumé
          </MagneticButton>
          <MagneticButton
            href={profile.socials.github}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.dl
          variants={fade}
          custom={3}
          initial="hidden"
          animate="visible"
          className="mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl glass sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="px-5 py-4">
              <dt className="font-display text-2xl font-semibold text-fg sm:text-3xl">
                {s.value}
              </dt>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
          Scroll
        </span>
        <span className="relative h-10 w-6 rounded-full border border-fg/20">
          <motion.span
            animate={{ y: [4, 16, 4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-teal"
          />
        </span>
      </motion.a>
    </section>
  );
}
