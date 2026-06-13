"use client";

import { motion } from "framer-motion";
import { Brain, Handshake, ShieldCheck, Zap } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Livraison rapide",
    text: "Projets structurés Agile/Scrum pour un time-to-market optimal et une exécution claire."
  },
  {
    icon: ShieldCheck,
    title: "Code production-ready",
    text: "CI/CD, tests, documentation et bonnes pratiques intégrés dès le départ."
  },
  {
    icon: Brain,
    title: "Expertise rare",
    text: "Java + IA + ERP : une combinaison différenciante sur le marché marocain."
  },
  {
    icon: Handshake,
    title: "Suivi client",
    text: "Support, maintenance et itérations post-livraison pour sécuriser la valeur créée."
  }
];

export default function WhyMe() {
  return (
    <section className="py-24 lg:py-32">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="mb-10 max-w-3xl">
          <p className="section-kicker">Confiance</p>
          <h2 className="mt-4 section-title">Pourquoi moi ?</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article key={reason.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} className="glass-card rounded-[28px] p-6">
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
