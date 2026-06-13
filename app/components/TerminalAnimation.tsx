"use client";

import { useEffect, useState } from "react";

const services = ["ERP Integration", "AI Agents", "Web Development", "E-commerce"];

export default function TerminalAnimation() {
  const [history, setHistory] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const current = services[index];
    let timeoutId: number | undefined;

    if (typed < current.length) {
      timeoutId = window.setTimeout(() => setTyped((value) => value + 1), 75);
    } else {
      timeoutId = window.setTimeout(() => {
        setHistory((previous) => [...previous.slice(-2), current]);
        setTyped(0);
        setIndex((value) => (value + 1) % services.length);
      }, 950);
    }

    return () => window.clearTimeout(timeoutId);
  }, [index, typed]);

  const activeLine = services[index].slice(0, typed);

  return (
    <div className="glass-card relative overflow-hidden rounded-[28px] border-white/15 p-5 shadow-glass">
      <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-4 text-xs text-text-secondary">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-300/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-300/80" />
        <span className="ml-2 font-mono">hamza@casablanca:~</span>
      </div>

      <div className="space-y-2 font-mono text-sm text-text-primary">
        <p className="text-accent-cyan">$ hamza --services</p>
        {history.map((line) => (
          <p key={line} className="text-text-secondary">
            &gt; {line}
          </p>
        ))}
        <p>
          <span className="text-text-secondary">&gt; </span>
          <span>{activeLine}</span>
          <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-accent-cyan align-middle" />
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent" />
    </div>
  );
}
