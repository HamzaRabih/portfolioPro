"use client";

import { motion } from "framer-motion";
import { Brain, Handshake, ShieldCheck, Zap } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const REASONS_META = [
  { key: "fast", icon: Zap },
  { key: "production", icon: ShieldCheck },
  { key: "expertise", icon: Brain },
  { key: "client", icon: Handshake }
] as const;

export default function WhyMe() {
  const { t } = useLanguage();

  const reasons = REASONS_META.map((r) => ({
    key: r.key,
    icon: r.icon,
    title: t(`whyme.reasons.${r.key}.title`),
    text: t(`whyme.reasons.${r.key}.text`)
  }));

  return (
    <section className="py-14 lg:py-20">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-3xl"
        >
          <p className="section-kicker">{t("whyme.kicker")}</p>
          <h2 className="mt-4 section-title">{t("whyme.title")}</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="glass-card rounded-[28px] p-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-accent-cyan shadow-glow">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{reason.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
