"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  fetchRepos,
  fetchUser,
  languageBreakdown,
  relativeTime,
  LANG_COLORS,
  type EnrichedRepo,
  type GithubUser,
} from "@/lib/github";
import { GITHUB_USERNAME, profile } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((m) => m.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-28 w-full animate-pulse rounded-xl bg-fg/[0.04]" />
    ),
  }
);

const calendarTheme = {
  dark: ["#0d1018", "#143b39", "#0f766e", "#14b8a6", "#5eead4"],
};

function langDot(lang: string | null) {
  return LANG_COLORS[lang ?? ""] ?? "#8a90a0";
}

export default function GitHubActivity() {
  const [repos, setRepos] = useState<EnrichedRepo[] | null>(null);
  const [user, setUser] = useState<GithubUser | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([fetchRepos(), fetchUser()])
      .then(([r, u]) => {
        if (!active) return;
        setRepos(r);
        setUser(u);
      })
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, []);

  const langs = repos ? languageBreakdown(repos) : [];
  const totalStars =
    repos?.reduce((a, r) => a + r.stargazers_count, 0) ?? 0;

  const stats = [
    { value: user ? `${user.public_repos}` : "—", label: "Repositories" },
    { value: `${totalStars}`, label: "Stars" },
    { value: user ? `${user.followers}` : "—", label: "Followers" },
    { value: `${langs.length || "—"}`, label: "Languages" },
  ];

  return (
    <section id="github" className="relative scroll-mt-24 px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Open source"
          title="Live from"
          accent="GitHub."
          description="Pulled in real time from the GitHub API — the repositories and contribution graph below update themselves."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Repo list */}
          <div className="space-y-4">
            {error && (
              <GlassCard className="p-6">
                <p className="text-sm text-muted">
                  Couldn&apos;t reach the GitHub API right now (it rate-limits
                  anonymous requests).{" "}
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal underline-offset-4 hover:underline"
                  >
                    Browse the profile directly ↗
                  </a>
                </p>
              </GlassCard>
            )}

            {!repos && !error &&
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl bg-fg/[0.04]"
                />
              ))}

            {repos?.slice(0, 4).map((r, i) => (
              <motion.a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="block"
              >
                <GlassCard className="p-5 transition-colors hover:border-teal/30">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-fg">
                      {r.displayName}
                    </h3>
                    <span className="font-mono text-[11px] text-faint">
                      {relativeTime(r.updated_at)}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                    {r.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-muted">
                    {r.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: langDot(r.language) }}
                        />
                        {r.language}
                      </span>
                    )}
                    <span>★ {r.stargazers_count}</span>
                    {r.forks_count > 0 && <span>⑂ {r.forks_count}</span>}
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>

          {/* Side: stats + languages */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl glass">
              {stats.map((s) => (
                <div key={s.label} className="px-5 py-4">
                  <p className="font-display text-3xl font-semibold text-fg">
                    {s.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {langs.length > 0 && (
              <GlassCard className="p-6">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  Language mix
                </p>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-fg/5">
                  {langs.map((l) => (
                    <span
                      key={l.name}
                      style={{
                        width: `${l.pct}%`,
                        backgroundColor: langDot(l.name),
                      }}
                    />
                  ))}
                </div>
                <ul className="mt-4 space-y-1.5">
                  {langs.map((l) => (
                    <li
                      key={l.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2 text-muted">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langDot(l.name) }}
                        />
                        {l.name}
                      </span>
                      <span className="font-mono text-[11px] text-faint">
                        {l.pct}%
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            )}
          </div>
        </div>

        {/* Contribution calendar */}
        <GlassCard className="mt-6 overflow-x-auto p-6 sm:p-8">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
            Contribution graph
          </p>
          <div className="min-w-[640px]">
            <GitHubCalendar
              username={GITHUB_USERNAME}
              colorScheme="dark"
              theme={calendarTheme}
              blockSize={12}
              blockMargin={4}
              fontSize={12}
            />
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
