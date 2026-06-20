import { GITHUB_USERNAME } from "./data";

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
};

export type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
};

// Friendlier names / descriptions for repos that lack metadata on GitHub.
const ENRICH: Record<string, { title?: string; description?: string }> = {
  Udaya_LMS: {
    title: "Udaya LMS",
    description:
      "Production LMS — dual portals, JWT auth, AI mentorship & WhatsApp, live on Vercel.",
  },
  NJ: {
    title: "NJ Quotation System",
    description:
      "Full-stack quotation tool packaged as a one-click Windows installer.",
  },
  "olrac-signage": {
    title: "Olrac Signage",
    description:
      "Cloud digital-signage backend with playlist scheduling + Android TV clients.",
  },
  Olrac: {
    title: "Olrac",
    description: "Early iteration of the Olrac signage platform.",
  },
};

export function enrichRepo(repo: GithubRepo) {
  const e = ENRICH[repo.name];
  return {
    ...repo,
    displayName: e?.title ?? repo.name.replace(/[_-]/g, " "),
    description: repo.description ?? e?.description ?? "No description provided.",
  };
}

export type EnrichedRepo = ReturnType<typeof enrichRepo>;

const API = "https://api.github.com";

export async function fetchRepos(
  username = GITHUB_USERNAME
): Promise<EnrichedRepo[]> {
  const res = await fetch(
    `${API}/users/${username}/repos?per_page=100&sort=updated`,
    { headers: { Accept: "application/vnd.github+json" } }
  );
  if (!res.ok) throw new Error(`GitHub repos: ${res.status}`);
  const data: GithubRepo[] = await res.json();
  return data
    .sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))
    .map(enrichRepo);
}

export async function fetchUser(
  username = GITHUB_USERNAME
): Promise<GithubUser> {
  const res = await fetch(`${API}/users/${username}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub user: ${res.status}`);
  return res.json();
}

export function languageBreakdown(repos: EnrichedRepo[]) {
  const counts = new Map<string, number>();
  repos.forEach((r) => {
    if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  });
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, n]) => ({ name, pct: Math.round((n / total) * 100) }));
}

export function relativeTime(iso: string) {
  const diff = Date.now() - +new Date(iso);
  const d = Math.floor(diff / 86_400_000);
  if (d < 1) return "today";
  if (d < 30) return `${d}d ago`;
  const m = Math.floor(d / 30);
  if (m < 12) return `${m}mo ago`;
  return `${Math.floor(m / 12)}y ago`;
}

export const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "C#": "#178600",
  Kotlin: "#A97BFF",
  Java: "#b07219",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  PLpgSQL: "#336790",
};
