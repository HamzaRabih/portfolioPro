"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import TerminalAnimation from "@/app/components/TerminalAnimation";
import { useEffect, useState } from "react";

const stats = [
  { label: "années d'expérience", value: 3, suffix: "+" },
  { label: "projets livrés", value: 10, suffix: "+" },
  { label: "industries couvertes", value: 3, suffix: "" }
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 30;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      const progress = step / steps;
      setCount(Number((value * progress).toFixed(value % 1 === 0 ? 0 : 1)));
      if (step >= steps) {
        window.clearInterval(timer);
        setCount(value);
      }
    }, duration / steps);

    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <span className="font-display text-3xl font-extrabold text-text-primary sm:text-4xl">
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 lg:pt-36">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="blob blob-blue left-10 top-24 h-64 w-64 animate-floatSlow" />
        <div className="blob blob-purple right-10 top-20 h-80 w-80 animate-floatSlow [animation-delay:2s]" />
        <div className="blob blob-cyan bottom-0 left-1/3 h-72 w-72 animate-floatSlow [animation-delay:4s]" />
        <div className="grid-dots absolute inset-0 opacity-70" />
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-2xl">
          <span className="section-kicker">Casablanca, Maroc</span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
            Ingénieur Fullstack <span className="text-gradient"> Expert ERP &  IA</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
            Je transforme vos processus métier en solutions digitales intelligentes pour gagner du temps, fiabiliser l'exécution et accélérer la croissance.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#services" className="cta-button">
              Voir mes services
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index + 0.15 }} className="glass-card rounded-3xl p-4">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-1 text-sm text-text-secondary">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.15 }} className="relative">
          <div className="lg:hidden">
            <div className="glass-card rounded-[28px] p-5 text-center">
              <p className="font-mono text-sm text-accent-cyan">Terminal mobile</p>
              <p className="mt-3 text-lg font-semibold">ERP • IA • Web • E-commerce</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <TerminalAnimation />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-3xl p-5">
              <div className="mb-2 flex items-center gap-2 text-sm text-text-secondary">
                <Sparkles className="h-4 w-4 text-accent-cyan" />
                Focus marché
              </div>
              <p className="text-lg font-semibold text-text-primary">PME, industries, pharmaceutiques et e-commerce</p>
            </div>
            <div className="glass-card rounded-3xl p-5">
              <div className="mb-2 flex items-center gap-2 text-sm text-text-secondary">
                <Sparkles className="h-4 w-4 text-accent-purple" />
                Stack phare
              </div>
              <p className="text-lg font-semibold text-text-primary">Java Spring Boot, Angular, ERP Sage, ODOO, Python, LangChain</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
