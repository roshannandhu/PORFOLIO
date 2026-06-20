"use client";

import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-fg/8 px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-fg/15 bg-fg/5 font-display text-xs font-semibold">
            R<span className="text-teal">M</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Roshan Raj M — {year}
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-[12px] text-muted">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-fg"
          >
            Email
          </a>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          Built with Next.js · R3F · GSAP
        </p>
      </div>
    </footer>
  );
}
