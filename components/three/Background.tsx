"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

type Mode = "pending" | "none" | "low" | "high";

export default function Background() {
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMode("none");
      return;
    }
    setMode(window.innerWidth < 768 ? "low" : "high");
  }, []);

  return (
    <div className="fixed inset-0 -z-10" aria-hidden>
      {(mode === "low" || mode === "high") && (
        <Scene quality={mode === "high" ? "high" : "low"} />
      )}
      {/* Depth vignette — always present, blends canvas into the page */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,transparent_40%,rgba(6,7,10,0.55)_78%,#06070a_100%)]" />
    </div>
  );
}
