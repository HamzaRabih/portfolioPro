"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-bg-primary/70 py-10 backdrop-blur-xl">
      <div className="section-shell flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3 font-display text-xl font-bold">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-cyan">
              <Code2 className="h-5 w-5" />
            </span>
            Hamza RABIH
          </div>
          <p className="mt-3 max-w-md text-sm text-text-secondary">{t("footer.tagline")}</p>
          <p className="mt-2 text-xs text-text-secondary">{t("footer.copyright")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-text-secondary">
          <Link href="#services" className="transition hover:text-text-primary">
            {t("navbar.services")}
          </Link>
          <Link href="#projects" className="transition hover:text-text-primary">
            {t("footer.projects")}
          </Link>
          <Link href="#contact" className="transition hover:text-text-primary">
            {t("navbar.contact")}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a href="mailto:hamzarabih98@gmail.com" className="tag-pill">
            <Mail className="h-4 w-4" />
          </a>
          <a href="https://www.linkedin.com/in/hamza-rabih/" target="_blank" rel="noreferrer" className="tag-pill">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="https://github.com/HamzaRabih" target="_blank" rel="noreferrer" className="tag-pill">
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
