"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Zap } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export type ServiceItem = {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  summary: string;
  bullets: string[];
  stack: string[];
  badge?: string;
};

type ServiceCardProps = {
  service: ServiceItem;
  onLearnMore: (id: string) => void;
};

export default function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  const { t } = useLanguage();
  const Icon = service.icon;

  return (
    <motion.article whileHover={{ y: -8 }} transition={{ duration: 0.25 }} className="glass-card group relative overflow-hidden rounded-[30px] p-6 neo-border">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.accent}`} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-white shadow-glow`}>
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold text-text-primary">{service.title}</h3>
        </div>
        {service.badge ? (
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-accent-cyan">
            {service.badge}
          </span>
        ) : null}
      </div>

      <p className="mt-4 text-sm leading-7 text-text-secondary">{service.summary}</p>

      <ul className="mt-5 space-y-3 text-sm text-text-primary">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {service.stack.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-text-secondary">
            {item}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onLearnMore(service.id)}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text-primary transition hover:border-accent-cyan/50 hover:bg-white/10"
      >
        {t("services.learnMore")}
        <ArrowRight className="h-4 w-4" />
      </button>

      <div className="pointer-events-none absolute -right-8 top-8 rounded-full bg-white/5 p-4 opacity-0 blur-0 transition duration-300 group-hover:opacity-100">
        <Zap className="h-8 w-8 text-accent-cyan" />
      </div>
    </motion.article>
  );
}
