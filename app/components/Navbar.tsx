"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Code2, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const links = [
    { label: t("navbar.about"), href: "#about" },
    { label: t("navbar.services"), href: "#services" },
    { label: t("navbar.projects"), href: "#projects" },
    { label: t("navbar.contact"), href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(currentScroll > 24);
      setProgress(height > 0 ? currentScroll / height : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-bg-primary/80 backdrop-blur-2xl" : "bg-transparent"}`}>
      <div className="section-shell flex h-20 items-center justify-between">
        <Link href="#top" className="flex items-center gap-3 font-display text-lg font-bold tracking-tight text-text-primary">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent-cyan shadow-glow">
            <Code2 className="h-5 w-5" />
          </span>
          <span>
            &lt;/&gt; Hamza RABIH
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-text-secondary transition hover:text-text-primary">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <a href="#contact" className="cta-button animate-pulseGlow">
            {t("hero.cta")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-text-primary"
            aria-label={t("navbar.openMenu")}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="h-1 w-full bg-white/5">
        <motion.div className="h-full origin-left bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-purple" style={{ scaleX: progress }} />
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.22 }}
            className="border-b border-white/10 bg-bg-primary/95 px-4 pb-5 pt-2 backdrop-blur-2xl md:hidden"
          >
            <div className="section-shell space-y-4">
              <nav className="grid gap-2">
                {links.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-primary">
                    {link.label}
                  </a>
                ))}
              </nav>
              <a href="#contact" onClick={() => setIsOpen(false)} className="cta-button w-full justify-center">
                {t("hero.cta")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
