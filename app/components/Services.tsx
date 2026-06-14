"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Code2, Database, X } from "lucide-react";
import ServiceCard, { ServiceItem } from "@/app/components/ServiceCard";
import { useState } from "react";

const services: ServiceItem[] = [
  {
    title: "Développement & Hébergement",
    icon: Code2,
    accent: "from-accent-blue via-blue-500 to-cyan-400",
    summary: "Développement d'applications sur mesure, architecture moderne et livraison prête pour la production.",
    bullets: [
      "Développement de sites web et applications sur mesure",
      "Solutions e-commerce personnalisées : Magento, Adobe Commerce avec intégration ERP",
      "Hébergement, déploiement, maintenance, microservices et scalabilité"
    ],
    stack: ["Java", "Angular", "Next.js", "Docker"],
    badge: "Populaire"
  },
  {
    title: "ERP & Systèmes d'Information",
    icon: Database,
    accent: "from-emerald-500 via-emerald-400 to-cyan-300",
    summary: "Intégration ERP et optimisation des flux métiers pour structurer les opérations et fiabiliser les données.",
    bullets: [
      "Paramétrage et consultation Sage 100 / Sage X3",
      "Mise en place et paramétrage ODOO",
      "Intégration LIMS, CRM, migration et optimisation ERP"
    ],
    stack: ["Sage 100", "Sage X3", "ODOO", "SQL Server"],
    badge: "Nouveau"
  },
  {
    title: "Intelligence Artificielle & Automatisation",
    icon: Bot,
    accent: "from-accent-purple via-violet-500 to-fuchsia-500",
    summary: "Agents IA, RAG documentaire et automatisation intelligente pour accélérer les tâches répétitives.",
    bullets: [
      "Modèles IA sur mesure pour ventes, achats et stocks",
      "Agents IA autonomes pour automatiser les tâches répétitives",
      "Agent IA ERP pour Sage 100 et ODOO avec création de devis et rapprochement bancaire"
    ],
    stack: ["LangChain", "LangGraph", "Python", "RAG", "OpenAI"],
    badge: "Nouveau"
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="scroll-mt-28 py-24 lg:py-32">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="mb-12 max-w-3xl">
          <p className="section-kicker">Services</p>
          <h2 className="mt-4 section-title">Ce que je construis pour vous</h2>
          <p className="mt-4 section-copy">Des solutions digitales pensées pour votre métier, vos contraintes de production et votre besoin de performance.</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} onLearnMore={setSelectedService} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-md">
            <motion.div initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 18 }} className="glass-card relative w-full max-w-2xl rounded-[32px] p-6 sm:p-8">
              <button type="button" onClick={() => setSelectedService(null)} className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-text-primary">
                <X className="h-4 w-4" />
              </button>

              <p className="section-kicker">Détails</p>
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
                {selectedService.stack.map((stack) => (
                  <span key={stack} className="tag-pill">
                    {stack}
                  </span>
                ))}
              </div>

              <a href="#contact" onClick={() => setSelectedService(null)} className="cta-button mt-8">
                Demander un devis
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
