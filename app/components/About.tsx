"use client";

import { motion } from "framer-motion";
import { GraduationCap, Languages, MapPin } from "lucide-react";

const timeline = [
  {
    title: "Industrie pharmaceutique",
    period: "Expérience métier",
    text: "Développement de solutions orientées production, stock, opérations et support pour des contextes pharma."
  },
  {
    title: "Négoce import / export",
    period: "Expérience métier",
    text: "Conception d'outils de gestion et d'automatisation pour fluidifier les échanges, les flux et le suivi des opérations."
  },
  {
    title: "Université",
    period: "Formation",
    text: "Master d'Université en Ingénierie Informatique, Big Data et Cloud Computing, complété par une Licence en Génie Informatique."
  }
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-24 lg:py-32">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="mb-12 max-w-3xl">
          <p className="section-kicker">À propos</p>
          <h2 className="mt-4 section-title">Qui suis-je ?</h2>
          <p className="mt-4 section-copy">
            Ingénieur logiciel basé à Casablanca, avec 3 ans d'expérience dans le développement web, l'intégration ERP et l'automatisation IA.
            Mon approche vise des solutions fiables, utiles et alignées sur vos processus métiers.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-card rounded-[32px] p-8">
            <div className="mx-auto flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent text-center shadow-glow">
              <div>
                <p className="font-display text-6xl font-extrabold tracking-tight text-text-primary">HR</p>
                <p className="mt-2 font-display text-base font-bold uppercase tracking-[0.35em] text-accent-cyan">HAMZA RABIH</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {[
                { label: "🇲🇦", title: "Français / Arabe" },
                { label: "🇬🇧", title: "English" },
                { label: "🇫🇷", title: "Français professionnel" }
              ].map((badge) => (
                <span key={badge.title} className="tag-pill" title={badge.title}>
                  {badge.label}
                  <span>{badge.title}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-3 text-sm text-text-secondary sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-4">
                <MapPin className="mb-2 h-5 w-5 text-accent-cyan" />
                Casablanca, Maroc
              </div>
              <div className="glass-card rounded-2xl p-4">
                <Languages className="mb-2 h-5 w-5 text-accent-purple" />
                FR / EN / Darija
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-card rounded-[32px] p-8">
              <div className="flex items-center gap-3 text-accent-cyan">
                <GraduationCap className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.24em]">Expérience & formation</span>
              </div>
              <div className="mt-6 space-y-5">
                {timeline.map((item) => (
                  <div key={item.title} className="relative border-l border-white/10 pl-5">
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
