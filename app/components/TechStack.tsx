"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const GROUPS_META = [
  { key: "backend", items: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Hibernate"] },
  { key: "frontend", items: ["Angular", "TypeScript", "Next.js", "React", "HTML/CSS"] },
  { key: "ai", items: ["Python", "LangChain", "LangGraph", "OpenAI", "Ollama", "RAG"] },
  { key: "erp", items: ["Sage 100", "Sage X3", "ODOO"] },
  { key: "devops", items: ["Docker", "Jenkins", "GitLab CI", "AWS S3", "Nginx"] },
  { key: "db", items: ["PostgreSQL", "MySQL", "SQL Server", "Power BI"] }
] as const;

export default function TechStack() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".tech-chip", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%"
        }
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  const groups = GROUPS_META.map((g) => ({
    key: g.key,
    title: t(`techstack.groups.${g.key}`),
    items: g.items
  }));

  return (
    <section className="py-24 lg:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-3xl"
        >
          <p className="section-kicker">{t("techstack.kicker")}</p>
          <h2 className="mt-4 section-title">{t("techstack.title")}</h2>
        </motion.div>

        <div ref={containerRef} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group) => (
            <div key={group.key} className="glass-card rounded-[28px] p-6">
              <p className="font-display text-xl font-bold text-text-primary">{group.title}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="tech-chip rounded-full border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-text-primary"
                    title={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
