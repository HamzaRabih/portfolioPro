"use client";

import { motion } from "framer-motion";
import { Badge } from "lucide-react";

export type ProjectItem = {
  title: string;
  description: string;
  stack: string[];
  tag: string;
  color: string;
  category: string;
};

type ProjectCardProps = {
  project: ProjectItem;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ duration: 0.25 }} className="glass-card group relative overflow-hidden rounded-[30px] p-6 neo-border">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.color}`} />
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-text-secondary">
          <Badge className="h-3.5 w-3.5 text-accent-cyan" />
          {project.tag}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-text-secondary">{project.category}</span>
      </div>

      <h3 className="mt-5 font-display text-2xl font-bold text-text-primary">{project.title}</h3>
      <p className="mt-4 text-sm leading-7 text-text-secondary">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-text-secondary">
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
