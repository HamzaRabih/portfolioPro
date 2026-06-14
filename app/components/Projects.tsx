"use client";

import { motion } from "framer-motion";
import FilterTabs from "@/app/components/FilterTabs";
import ProjectCard, { ProjectItem } from "@/app/components/ProjectCard";
import { useMemo, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

type FilterKey = "all" | "ERP" | "IA" | "Web" | "Industrie";

const FILTER_KEYS: FilterKey[] = ["all", "ERP", "IA", "Web", "Industrie"];

type ProjectMeta = {
  key: string;
  stack: string[];
  filterKey: FilterKey | FilterKey[];
  color: string;
};

const PROJECT_META: ProjectMeta[] = [
  {
    key: "agentErp",
    stack: ["LangGraph", "LangChain", "Java Spring Boot", "RAG"],
    filterKey: ["ERP", "IA"],
    color: "from-accent-purple via-violet-500 to-fuchsia-500"
  },
  {
    key: "suiviProduction",
    stack: ["Java Spring Boot", "Angular 16", "REST API"],
    filterKey: "Industrie",
    color: "from-accent-blue via-sky-500 to-cyan-400"
  },
  {
    key: "gestionStock",
    stack: ["Spring Boot", "Angular", "SQL Server"],
    filterKey: "Industrie",
    color: "from-accent-blue via-sky-500 to-cyan-400"
  },
  {
    key: "ecommerce",
    stack: ["Spring Cloud", "Eureka", "Docker"],
    filterKey: "Web",
    color: "from-accent-cyan via-cyan-400 to-blue-400"
  },
  {
    key: "assistantIa",
    stack: ["Spring AI", "GPT-4", "DALL-E 3", "Ollama"],
    filterKey: "IA",
    color: "from-accent-purple via-violet-500 to-fuchsia-500"
  },
  {
    key: "recrutement",
    stack: ["Spring Boot", "JavaScript", "Ajax"],
    filterKey: "Web",
    color: "from-emerald-500 via-teal-400 to-cyan-300"
  },
  {
    key: "migrationSage",
    stack: ["Sage 100", "SQL Server", "ETL"],
    filterKey: "ERP",
    color: "from-accent-purple via-violet-500 to-fuchsia-500"
  },
  {
    key: "odoo",
    stack: ["ODOO", "Python", "PostgreSQL", "AWS"],
    filterKey: "ERP",
    color: "from-accent-purple via-violet-500 to-fuchsia-500"
  }
];

export default function Projects() {
  const { t, locale } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filterLabels = FILTER_KEYS.map((k) => t(`projects.filters.${k}`));
  const activeLabel = t(`projects.filters.${activeFilter}`);

  const handleFilterChange = (label: string) => {
    const index = filterLabels.indexOf(label);
    setActiveFilter(index >= 0 ? FILTER_KEYS[index] : "all");
  };

  const translatedProjects: ProjectItem[] = useMemo(
    () =>
      PROJECT_META.map((meta) => {
        const keys = Array.isArray(meta.filterKey) ? meta.filterKey : [meta.filterKey];
        const categoryLabel = keys.map((k) => t(`projects.filters.${k}`)).join(" • ");
        return {
          title: t(`projects.items.${meta.key}.title`),
          description: t(`projects.items.${meta.key}.description`),
          tag: t(`projects.items.${meta.key}.tag`),
          stack: meta.stack,
          color: meta.color,
          category: categoryLabel
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale]
  );

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return translatedProjects;
    return translatedProjects.filter((_, i) => {
      const fk = PROJECT_META[i].filterKey;
      return Array.isArray(fk) ? fk.includes(activeFilter) : fk === activeFilter;
    });
  }, [activeFilter, translatedProjects]);

  return (
    <section id="projects" className="scroll-mt-28 py-14 lg:py-20">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-3xl"
        >
          <p className="section-kicker">{t("projects.kicker")}</p>
          <h2 className="mt-4 section-title">{t("projects.title")}</h2>
          <p className="mt-4 section-copy">{t("projects.subtitle")}</p>
        </motion.div>

        <div className="mb-8">
          <FilterTabs tabs={filterLabels} activeTab={activeLabel} onChange={handleFilterChange} />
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
