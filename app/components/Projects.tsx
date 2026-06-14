"use client";

import { motion } from "framer-motion";
import FilterTabs from "@/app/components/FilterTabs";
import ProjectCard, { ProjectItem } from "@/app/components/ProjectCard";
import { useMemo, useState } from "react";

const tabs = ["Tous", "ERP", "IA", "Web", "Industrie"];

const projects: ProjectItem[] = [
  {
    title: "Agent IA ERP Sage 100",
    description: "Automatisation de la création de devis, du rapprochement bancaire et de la gestion des stocks via conversations IA pour le client du négoce import / export.",
    stack: ["LangGraph", "LangChain", "Java Spring Boot", "RAG"],
    tag: "🤖 IA • 🏢 ERP",
    color: "from-accent-purple via-violet-500 to-fuchsia-500",
    category: ["ERP", "IA"]
  },
  {
    title: "Suivi Production Industrielle",
    description: "Monitoring temps réel des arrêts machines avec calcul automatique des indicateurs TRS, TRE et TRG pour le client de l'industrie pharma.",
    stack: ["Java Spring Boot", "Angular 16", "REST API"],
    tag: "🏭 Industrie",
    color: "from-accent-blue via-sky-500 to-cyan-400",
    category: "Industrie"
  },
  {
    title: "Gestion Stock & Maintenance",
    description: "Système de gestion des pièces de rechange et maintenance pour les machines du client de l'industrie pharma.",
    stack: ["Spring Boot", "Angular", "SQL Server"],
    tag: "🏭 Industrie",
    color: "from-accent-blue via-sky-500 to-cyan-400",
    category: "Industrie"
  },
  {
    title: "Site E-commerce Professionnel",
    description: "Développement d'un site e-commerce moderne, rapide et évolutif pour vendre en ligne et améliorer l'expérience client.",
    stack: ["Spring Cloud", "Eureka", "Docker"],
    tag: "🛒 E-commerce",
    color: "from-accent-cyan via-cyan-400 to-blue-400",
    category: "Web"
  },
  {
    title: "Assistant IA documentaire intelligent",
    description: "Solution d'assistance qui retrouve rapidement les bonnes informations dans vos documents et visuels pour répondre aux questions métier et aider vos équipes au quotidien.",
    stack: ["Spring AI", "GPT-4", "DALL-E 3", "Ollama"],
    tag: "🤖 IA",
    color: "from-accent-purple via-violet-500 to-fuchsia-500",
    category: "IA"
  },
  {
    title: "Application Suivi Recrutement",
    description: "Application cloud de suivi des opérations de recrutement et des tâches administratives liées au processus RH pour un cabinet de recrutements.",
    stack: ["Spring Boot", "JavaScript", "Ajax"],
    tag: "🌐 Web",
    color: "from-emerald-500 via-teal-400 to-cyan-300",
    category: "Web"
  },
  {
    title: "Parametrage et Migration Sage 100",
    description: "Audit complet du système informatique, paramétrage de Sage 100 et migration technicofonctionnelle des données existantes pour optimiser la gestion financière et administrative de l'entreprise.",
    stack: ["Sage 100", "SQL Server", "ETL"],
    tag: "🏢 ERP",
    color: "from-accent-purple via-violet-500 to-fuchsia-500",
    category: "ERP"
  },
  {
    title: "Mise en Place ERP ODOO",
    description: "Implémentation complète d'ODOO incluant le paramétrage fonctionnel, la configuration des modules métier et la mise en place de l'infrastructure d'hébergement cloud sécurisée et performante.",
    stack: ["ODOO", "Python", "PostgreSQL", "AWS"],
    tag: "🏢 ERP",
    color: "from-accent-purple via-violet-500 to-fuchsia-500",
    category: "ERP"
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("Tous");

  const visibleProjects = useMemo(() => {
    if (activeTab === "Tous") {
      return projects;
    }

    return projects.filter((project) => {
      if (Array.isArray(project.category)) {
        return project.category.includes(activeTab);
      }
      return project.category === activeTab;
    });
  }, [activeTab]);

  return (
    <section id="projects" className="scroll-mt-28 py-24 lg:py-32">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="mb-10 max-w-3xl">
          <p className="section-kicker">Réalisations</p>
          <h2 className="mt-4 section-title">Projets réalisés</h2>
          <p className="mt-4 section-copy">Un aperçu de projets ERP, IA, web et industrie pensés pour générer un vrai impact opérationnel.</p>
        </motion.div>

        <div className="mb-8">
          <FilterTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
