# Roshan Raj M — Portfolio

A 3D, glassmorphism portfolio for **Roshan Raj M** — Full-Stack & AI/ML Engineer.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber · Framer Motion · GSAP**.

> Scaffolded on Next.js 16 (the current release), which is backward-compatible with the
> Next 15 App Router APIs this project targets.

## Features

- Interactive R3F 3D background — drifting particle field + distorted wireframe core, with
  bloom postprocessing, cursor/scroll parallax, mobile + reduced-motion fallbacks.
- "Obsidian glass" design system: layered frosted panels, aurora accent, film-grain overlay.
- Custom cursor, scroll progress bar, scrollspy nav, Lenis smooth scroll, magnetic buttons.
- Sections: Hero · About · Skills · Project Showcase · Architecture & Deployment · GitHub
  Activity (live) · Contact.
- **Live GitHub** repos, language mix, and contribution graph via the public GitHub API.
- **Working contact form** via Web3Forms (no backend).

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then paste your Web3Forms key
npm run dev                        # http://localhost:3000
```

### Contact form setup

The form uses [Web3Forms](https://web3forms.com) — free, no backend.

1. Visit https://web3forms.com and enter `roshannandhu1100@gmail.com` to get an access key.
2. Put it in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Restart `npm run dev`. Submissions arrive in your inbox.

Without a key the form fails gracefully and points visitors to email.

## Build & deploy

```bash
npm run build && npm run start
```

Deploy to **Vercel**: push to GitHub, import the repo, add the
`NEXT_PUBLIC_WEB3FORMS_KEY` environment variable, deploy.

## Editing content

All content lives in [`lib/data.ts`](lib/data.ts) — profile, skills, projects, experience,
education, capabilities. GitHub username is set there too (`GITHUB_USERNAME`). The headshot is
`public/headshot.jpg`; the résumé is `public/Roshan-Raj-CV.pdf`.
