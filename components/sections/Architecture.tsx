"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { capabilities, udayaArchitecture } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const core = udayaArchitecture.nodes.filter((n) => n.group !== "ext");
const ext = udayaArchitecture.nodes.filter((n) => n.group === "ext");
const connLabels = ["HTTPS", "proxy", "SQL query"];

function Node({
  label,
  sub,
  accent,
}: {
  label: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`arch-node relative w-full rounded-2xl border px-4 py-3.5 text-center backdrop-blur-md lg:w-44 ${
        accent
          ? "border-teal/30 bg-teal/[0.07]"
          : "border-fg/12 bg-fg/[0.04]"
      }`}
    >
      <p className="font-display text-base font-semibold text-fg">{label}</p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        {sub}
      </p>
    </div>
  );
}

export default function Architecture() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduce) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".arch-diagram", start: "top 78%" },
      });
      tl.from(".arch-node", {
        opacity: 0,
        y: 18,
        duration: 0.5,
        stagger: 0.12,
        ease: "power3.out",
      })
        .from(
          ".arch-line-h",
          { scaleX: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        )
        .from(
          ".arch-ext",
          { opacity: 0, y: 12, duration: 0.4, stagger: 0.1 },
          "-=0.3"
        );
    },
    { scope: root }
  );

  return (
    <section
      id="architecture"
      ref={root}
      className="relative scroll-mt-24 px-6 py-28 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Architecture & Deployment"
          title="I own the"
          accent="whole stack."
          description="Not just the code — the way it ships. Containers, reverse proxies, managed databases and the integrations that make a product real."
        />

        {/* Topology diagram */}
        <div className="arch-diagram mt-14">
          <GlassCard className="p-7 sm:p-10">
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
              {udayaArchitecture.title}
            </p>

            {/* Core pipeline */}
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              {core.map((n, i) => (
                <div
                  key={n.id}
                  className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row"
                >
                  <Node label={n.label} sub={n.sub} accent={n.id === "api"} />
                  {i < core.length - 1 && (
                    <div className="relative flex items-center justify-center lg:flex-1">
                      <div className="arch-line-h hidden h-px w-full origin-left bg-gradient-to-r from-teal/60 to-accent/60 lg:block" />
                      <div className="h-6 w-px bg-gradient-to-b from-teal/60 to-accent/60 lg:hidden" />
                      <span className="absolute -top-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:block">
                        {connLabels[i]}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* External integrations */}
            <div className="mt-10 border-t border-fg/8 pt-6">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Integrations wired into the API
              </p>
              <div className="flex flex-wrap gap-3">
                {ext.map((n) => (
                  <div
                    key={n.id}
                    className="arch-ext flex items-center gap-2.5 rounded-full border border-fg/12 bg-fg/[0.04] px-4 py-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-magenta" />
                    <span className="text-sm text-fg">{n.label}</span>
                    <span className="font-mono text-[10px] text-muted">
                      {n.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Capability grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <div
              key={c.title}
              className="arch-cap rounded-2xl border border-fg/10 bg-fg/[0.03] p-5 transition-colors hover:border-teal/30"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-fg">
                  {c.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {c.detail}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-fg/[0.05] px-2 py-0.5 font-mono text-[10px] text-teal/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
