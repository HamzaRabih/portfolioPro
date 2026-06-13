"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  needType: z.string().min(1, "Choisissez un besoin"),
  budget: z.string().min(1, "Choisissez un budget"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères")
});

type ContactValues = z.infer<typeof contactSchema>;

const defaultValues: ContactValues = {
  fullName: "",
  email: "",
  needType: "",
  budget: "",
  message: ""
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitError(null);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setSubmitError("Impossible d'envoyer le message pour le moment.");
      return;
    }

    reset(defaultValues);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 2800);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit(onSubmit)} className="glass-card relative overflow-hidden rounded-[32px] p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 sm:col-span-1">
            <span className="text-sm text-text-secondary">Nom complet*</span>
            <input {...register("fullName")} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-text-primary outline-none transition placeholder:text-text-secondary/60 focus:border-accent-cyan/60" placeholder="Hamza RABIH" />
            {errors.fullName ? <p className="text-sm text-rose-300">{errors.fullName.message}</p> : null}
          </label>

          <label className="space-y-2 sm:col-span-1">
            <span className="text-sm text-text-secondary">Email professionnel*</span>
            <input {...register("email")} type="email" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-text-primary outline-none transition placeholder:text-text-secondary/60 focus:border-accent-cyan/60" placeholder="contact@entreprise.com" />
            {errors.email ? <p className="text-sm text-rose-300">{errors.email.message}</p> : null}
          </label>

          <label className="space-y-2 sm:col-span-1">
            <span className="text-sm text-text-secondary">Type de besoin*</span>
            <select {...register("needType")} className="contact-select w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none transition focus:border-accent-cyan/60">
              <option value="">Choisir un besoin</option>
              <option value="Développement Web">Développement Web</option>
              <option value="ERP">ERP</option>
              <option value="Agent IA">Agent IA</option>
              <option value="Autre">Autre</option>
            </select>
            {errors.needType ? <p className="text-sm text-rose-300">{errors.needType.message}</p> : null}
          </label>

          <label className="space-y-2 sm:col-span-1">
            <span className="text-sm text-text-secondary">Budget estimé*</span>
            <select {...register("budget")} className="contact-select w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none transition focus:border-accent-cyan/60">
              <option value="">Choisir un budget</option>
              <option value="< 5 000 MAD">&lt; 5 000 MAD</option>
              <option value="5K–20K MAD">5K–20K MAD</option>
              <option value="20K–50K MAD">20K–50K MAD</option>
              <option value="> 50K MAD">&gt; 50K MAD</option>
            </select>
            {errors.budget ? <p className="text-sm text-rose-300">{errors.budget.message}</p> : null}
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm text-text-secondary">Message*</span>
            <textarea {...register("message")} rows={5} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-text-primary outline-none transition placeholder:text-text-secondary/60 focus:border-accent-cyan/60" placeholder="Décrivez votre projet, vos objectifs et vos contraintes." />
            {errors.message ? <p className="text-sm text-rose-300">{errors.message.message}</p> : null}
          </label>
        </div>

        {submitError ? <p className="mt-4 text-sm text-rose-300">{submitError}</p> : null}

        <button type="submit" disabled={isSubmitting} className="cta-button mt-6 disabled:cursor-not-allowed disabled:opacity-70">
          {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
          <Send className="h-4 w-4" />
        </button>

        <AnimatePresence>
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="absolute inset-0 flex items-center justify-center bg-bg-primary/90 backdrop-blur-sm">
              <div className="relative rounded-[28px] border border-emerald-400/20 bg-emerald-400/10 px-8 py-10 text-center shadow-glow">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-300" />
                <p className="mt-4 font-display text-2xl font-bold text-text-primary">Message envoyé</p>
                <p className="mt-2 text-sm text-text-secondary">Je reviens vers vous rapidement.</p>
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 0, x: 0 }}
                      animate={{ opacity: [0, 1, 0], y: [-10, -90], x: [0, (index % 2 === 0 ? 1 : -1) * 40] }}
                      transition={{ duration: 1.6, delay: index * 0.04, ease: "easeOut" }}
                      className={`absolute left-1/2 top-1/2 h-2 w-2 rounded-full ${index % 3 === 0 ? "bg-accent-blue" : index % 3 === 1 ? "bg-accent-cyan" : "bg-accent-purple"}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </form>
    </div>
  );
}
