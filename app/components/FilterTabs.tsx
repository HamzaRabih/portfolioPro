"use client";

import { motion } from "framer-motion";

type FilterTabsProps = {
  tabs: string[];
  activeTab: string;
  onChange: (value: string) => void;
};

export default function FilterTabs({ tabs, activeTab, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/5 p-2">
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={`relative rounded-full px-4 py-2 text-sm transition ${isActive ? "text-white" : "text-text-secondary hover:text-text-primary"}`}
          >
            {isActive ? <motion.span layoutId="activeFilterTab" className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple shadow-glow" /> : null}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}
