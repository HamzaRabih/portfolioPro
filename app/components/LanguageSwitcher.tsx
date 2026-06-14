"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1"
    >
      <button
        onClick={() => setLocale("fr")}
        className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
          locale === "fr" ? "bg-accent-cyan/20 text-accent-cyan" : "text-text-secondary hover:text-text-primary"
        }`}
        title="Français"
      >
        FR
      </button>
      <button
        onClick={() => setLocale("en")}
        className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
          locale === "en" ? "bg-accent-cyan/20 text-accent-cyan" : "text-text-secondary hover:text-text-primary"
        }`}
        title="English"
      >
        EN
      </button>
    </motion.div>
  );
}
