"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Languages } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const TIMELINE_KEYS = ["pharma", "commerce", "university"] as const;

const LANGUAGE_BADGES = [
  { flag: "🇲🇦", titleKey: "Arabe / Darija" },
  { flag: "🇬🇧", titleKey: "English" },
  { flag: "🇫🇷", titleKey: "Français professionnel" }
] as const;

export default function About() {
  const { t } = useLanguage();

  const timeline = TIMELINE_KEYS.map((key) => ({
    key,
    title: t(`about.timeline.${key}.title`),
    period: t(`about.timeline.${key}.period`),
    text: t(`about.timeline.${key}.text`)
  }));

  return (
    <section id="about" className="scroll-mt-28 py-14 lg:py-20">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-kicker">{t("about.kicker")}</p>
          <h2 className="mt-4 section-title">{t("about.title")}</h2>
          <p className="mt-4 section-copy">{t("about.copy")}</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-[32px] p-8"
          >
            <div className="mx-auto flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent text-center shadow-glow">
              <div>
                <p className="font-display text-6xl font-extrabold tracking-tight text-text-primary">HR</p>
                <p className="mt-2 font-display text-base font-bold uppercase tracking-[0.35em] text-accent-cyan">HAMZA RABIH</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {LANGUAGE_BADGES.map((badge) => (
                <span key={badge.titleKey} className="tag-pill" title={badge.titleKey}>
                  {badge.flag}
                  <span>{badge.titleKey}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-3 text-sm text-text-secondary sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-4">
                <MapPin className="mb-2 h-5 w-5 text-accent-cyan" />
                {t("contact.location")}
              </div>
              <div className="glass-card rounded-2xl p-4">
                <Languages className="mb-2 h-5 w-5 text-accent-purple" />
                FR / EN / Darija
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card rounded-[32px] p-8"
            >
              <div className="flex items-center gap-3 text-accent-cyan">
                <GraduationCap className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.24em]">
                  {t("about.experienceFormation")}
                </span>
              </div>
              <div className="mt-6 space-y-5">
                {timeline.map((item) => (
                  <div key={item.key} className="relative border-l border-white/10 pl-5">
                    <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-accent-blue shadow-glow" />
                    <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-accent-cyan/80">{item.period}</p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
