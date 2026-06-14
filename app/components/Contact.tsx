"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import ContactForm from "@/app/components/ContactForm";
import { useLanguage } from "@/lib/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-28 py-24 lg:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-3xl"
        >
          <p className="section-kicker">{t("contact.kicker")}</p>
          <h2 className="mt-4 section-title">{t("contact.title")}</h2>
          <p className="mt-4 section-copy">{t("contact.subtitle")}</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <div className="glass-card rounded-[32px] p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-300" />
                {t("contact.available")}
              </div>

              <div className="mt-6 space-y-4 text-sm text-text-secondary">
                <a href="mailto:hamzarabih98@gmail.com" className="flex items-center gap-3 transition hover:text-text-primary">
                  <Mail className="h-4 w-4 text-accent-cyan" />
                  hamzarabih98@gmail.com
                </a>
                <a href="tel:+212601738233" className="flex items-center gap-3 transition hover:text-text-primary">
                  <Phone className="h-4 w-4 text-accent-cyan" />
                  0601738233
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-accent-cyan" />
                  {t("contact.location")}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.linkedin.com/in/hamza-rabih/" target="_blank" rel="noreferrer" className="tag-pill">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a href="https://github.com/HamzaRabih" target="_blank" rel="noreferrer" className="tag-pill">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
                <ShieldCheck className="h-5 w-5 text-accent-cyan" />
                {t("contact.certification")}
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
