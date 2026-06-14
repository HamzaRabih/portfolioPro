"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Code2, Database, X } from "lucide-react";
import ServiceCard, { ServiceItem } from "@/app/components/ServiceCard";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const SERVICES_META = [
  {
    id: "development",
    icon: Code2,
    accent: "from-accent-blue via-blue-500 to-cyan-400",
    stack: ["Java", "Angular", "Next.js", "Docker"],
    badgeKey: "popular"
  },
  {
    id: "erp",
    icon: Database,
    accent: "from-emerald-500 via-emerald-400 to-cyan-300",
    stack: ["Sage 100", "Sage X3", "ODOO", "SQL Server"],
    badgeKey: "new"
  },
  {
    id: "ai",
    icon: Bot,
    accent: "from-accent-purple via-violet-500 to-fuchsia-500",
    stack: ["LangChain", "LangGraph", "Python", "RAG", "OpenAI"],
    badgeKey: "new"
  }
] as const;

export default function Services() {
  const { t } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const services: ServiceItem[] = SERVICES_META.map((s) => ({
    id: s.id,
    title: t(`services.${s.id}.title`),
    icon: s.icon,
    accent: s.accent,
    summary: t(`services.${s.id}.summary`),
    bullets: [
      t(`services.${s.id}.bullet1`),
      t(`services.${s.id}.bullet2`),
      t(`services.${s.id}.bullet3`)
    ],
    stack: [...s.stack],
    badge: t(`services.${s.badgeKey}`)
  }));

  const selectedService = services.find((s) => s.id === selectedServiceId) ?? null;

  return (
    <section id="services" className="scroll-mt-28 py-24 lg:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-kicker">{t("services.kicker")}</p>
          <h2 className="mt-4 section-title">{t("services.title")}</h2>
          <p className="mt-4 section-copy">{t("services.subtitle")}</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onLearnMore={setSelectedServiceId} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 18 }}
              className="glass-card relative w-full max-w-2xl rounded-[32px] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedServiceId(null)}
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="section-kicker">{t("services.details")}</p>
              <h3 className="mt-3 font-display text-3xl font-bold">{selectedService.title}</h3>
              <p className="mt-4 text-sm leading-7 text-text-secondary">{selectedService.summary}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {selectedService.bullets.map((bullet) => (
                  <div key={bullet} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-primary">
                    {bullet}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedService.stack.map((item) => (
                  <span key={item} className="tag-pill">
                    {item}
                  </span>
                ))}
              </div>

              <a href="#contact" onClick={() => setSelectedServiceId(null)} className="cta-button mt-8">
                {t("services.requestQuote")}
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
