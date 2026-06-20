"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

type Status = "idle" | "submitting" | "success" | "error";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

const methods = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    label: "LinkedIn",
    value: "roshan-raj-m",
    href: profile.socials.linkedin,
  },
  { label: "GitHub", value: "roshannandhu", href: profile.socials.github },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!ACCESS_KEY) {
      setStatus("error");
      setMessage(
        "Form isn't configured yet — please email me directly for now."
      );
      return;
    }

    setStatus("submitting");
    const payload = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...payload }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setMessage("Thanks — your message landed. I'll reply soon.");
        form.reset();
      } else {
        throw new Error(json.message);
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try email instead.");
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build"
          accent="something."
          description="Have a role, a project, or just want to talk shop? My inbox is open."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — methods */}
          <div className="space-y-4">
            <GlassCard className="p-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  Available for work
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-fg">
                Based in {profile.location} — working with teams everywhere.
              </p>
            </GlassCard>

            <div className="grid gap-px overflow-hidden rounded-2xl glass">
              {methods.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-fg/[0.04]"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                    {m.label}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-fg">
                    {m.value}
                    <span className="text-teal opacity-0 transition-opacity group-hover:opacity-100">
                      ↗
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <GlassCard strong className="p-7 sm:p-8">
            <form onSubmit={onSubmit} className="space-y-5">
              {/* honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <input
                type="hidden"
                name="subject"
                value="New message from your portfolio"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    name="name"
                    required
                    placeholder="Jane Doe"
                    className="input"
                  />
                </Field>
                <Field label="Email">
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="input"
                  />
                </Field>
              </div>

              <Field label="Message">
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about the role or project…"
                  className="input resize-none"
                />
              </Field>

              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className="group relative w-full overflow-hidden rounded-xl bg-fg px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-teal disabled:opacity-60"
              >
                {status === "submitting"
                  ? "Sending…"
                  : status === "success"
                    ? "Sent ✓"
                    : "Send message →"}
              </button>

              <AnimatePresence>
                {(status === "success" || status === "error") && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm ${
                      status === "success" ? "text-teal" : "text-magenta"
                    }`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </GlassCard>
        </div>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid color-mix(in oklab, var(--color-fg) 10%, transparent);
          background: color-mix(in oklab, var(--color-fg) 3%, transparent);
          padding: 0.75rem 0.9rem;
          font-size: 0.9rem;
          color: var(--color-fg);
          transition: border-color 0.2s;
        }
        .input::placeholder {
          color: var(--color-faint);
        }
        .input:focus {
          outline: none;
          border-color: color-mix(in oklab, var(--color-teal) 50%, transparent);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
