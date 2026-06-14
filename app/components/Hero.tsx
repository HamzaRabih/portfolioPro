"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import TerminalAnimation from "@/app/components/TerminalAnimation";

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

const STATS_CONFIG = [
  { key: "experience", value: 3, suffix: "+" },
  { key: "projects", value: 10, suffix: "+" },
  { key: "industries", value: 3, suffix: "" }
] as const;

export default function Hero() {
  const { t } = useLanguage();

  const stats = STATS_CONFIG.map((s) => ({
    key: s.key,
    value: s.value,
    suffix: s.suffix,
    label: t(`hero.stats.${s.key}`)
  }));

  return (
    <section className="relative flex min-h-screen items-center pt-32 pb-16 lg:pt-40 lg:pb-20" id="top">
      <div className="section-shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-text-secondary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-cyan" />
            {t("hero.location")}
          </div>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-text-primary sm:text-6xl xl:text-7xl">
            {t("hero.title")}
            <br />
            <span className="bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-purple bg-clip-text text-transparent">
              {t("hero.titleHighlight")}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-text-secondary">
            {t("hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#services" className="cta-button animate-pulseGlow">
              {t("hero.cta")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index + 0.15 }}
                className="glass-card rounded-3xl p-4"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-1 text-sm text-text-secondary">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative"
        >
          <div className="lg:hidden">
            <div className="glass-card rounded-[28px] p-5 text-center">
              <p className="font-mono text-sm text-accent-cyan">{t("hero.terminal")}</p>
              <p className="mt-3 text-lg font-semibold">{t("hero.keywords")}</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <TerminalAnimation />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-3xl p-5">
              <div className="mb-2 flex items-center gap-2 text-sm text-text-secondary">
                <Sparkles className="h-4 w-4 text-accent-cyan" />
                {t("hero.market")}
              </div>
              <p className="text-lg font-semibold text-text-primary">{t("hero.focus")}</p>
            </div>
            <div className="glass-card rounded-3xl p-5">
              <div className="mb-2 flex items-center gap-2 text-sm text-text-secondary">
                <Sparkles className="h-4 w-4 text-accent-purple" />
                {t("hero.tech")}
              </div>
              <p className="text-lg font-semibold text-text-primary">{t("hero.stack")}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
