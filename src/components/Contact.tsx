"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <section id="kontakt" className="py-24 lg:py-32 relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -bottom-20 -left-20 h-[28rem] w-[28rem] rounded-full bg-sage-100/60 blur-3xl" />
        <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-lavender-soft/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
              Objednanie — Kontakt
            </span>
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
              Napíšte mi —{" "}
              <span className="italic text-sage-600">som tu pre vás.</span>
            </h2>
            <p className="mt-6 text-lg text-ink-700 leading-relaxed">
              Najjednoduchšia cesta je krátka správa cez formulár, e-mail alebo
              telefón. Ozvem sa vám späť, zvyčajne do 24 hodín v pracovných
              dňoch.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href="tel:+421948610991"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-cream-soft/60 hover:bg-sage-50 border border-sage-100 transition-colors duration-200 cursor-pointer"
              >
                <span className="h-12 w-12 rounded-full bg-sage-100 group-hover:bg-sage-200 flex items-center justify-center text-sage-700 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500">
                    Telefón / SMS
                  </p>
                  <p className="mt-0.5 font-serif text-xl text-sage-800">
                    0948 610 991
                  </p>
                </div>
              </a>

              <a
                href="mailto:posta@poradenstvopreludi.sk"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-cream-soft/60 hover:bg-sage-50 border border-sage-100 transition-colors duration-200 cursor-pointer"
              >
                <span className="h-12 w-12 rounded-full bg-sage-100 group-hover:bg-sage-200 flex items-center justify-center text-sage-700 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6L12 13 2 6" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-500">
                    E-mail
                  </p>
                  <p className="mt-0.5 font-serif text-xl text-sage-800 break-all">
                    posta@poradenstvopreludi.sk
                  </p>
                </div>
              </a>
            </div>

            <p className="mt-8 text-sm text-ink-500 leading-relaxed italic">
              Vaše údaje sú v bezpečí. Všetko, čo si napíšeme, ostáva dôverné.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={onSubmit}
              className="p-8 lg:p-10 rounded-3xl bg-cream border border-sage-100 shadow-lg shadow-sage-700/5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="meno"
                    className="block text-sm font-medium text-ink-700 mb-2"
                  >
                    Meno a priezvisko
                  </label>
                  <input
                    id="meno"
                    name="meno"
                    type="text"
                    required
                    placeholder="Jana Novotná"
                    className="w-full px-4 py-3 rounded-2xl bg-cream-soft/50 border border-sage-100 focus:border-sage-400 focus:bg-cream focus:outline-none focus:ring-2 focus:ring-sage-200 transition-all duration-200 placeholder:text-ink-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="kontakt"
                    className="block text-sm font-medium text-ink-700 mb-2"
                  >
                    Telefón alebo e-mail
                  </label>
                  <input
                    id="kontakt"
                    name="kontakt"
                    type="text"
                    required
                    placeholder="vas@email.sk"
                    className="w-full px-4 py-3 rounded-2xl bg-cream-soft/50 border border-sage-100 focus:border-sage-400 focus:bg-cream focus:outline-none focus:ring-2 focus:ring-sage-200 transition-all duration-200 placeholder:text-ink-300"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="téma"
                  className="block text-sm font-medium text-ink-700 mb-2"
                >
                  Preferovaná forma stretnutia
                </label>
                <select
                  id="téma"
                  name="téma"
                  className="w-full px-4 py-3 rounded-2xl bg-cream-soft/50 border border-sage-100 focus:border-sage-400 focus:bg-cream focus:outline-none focus:ring-2 focus:ring-sage-200 transition-all duration-200 cursor-pointer"
                  defaultValue="osobne"
                >
                  <option value="osobne">Osobné stretnutie</option>
                  <option value="online">Online konzultácia</option>
                  <option value="telefon">Telefonický rozhovor</option>
                  <option value="neviem">Neviem, poraďte mi</option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="sprava"
                  className="block text-sm font-medium text-ink-700 mb-2"
                >
                  Vaša správa
                </label>
                <textarea
                  id="sprava"
                  name="sprava"
                  rows={5}
                  required
                  placeholder="Krátko napíšte, čo vás privádza. Nemusí to byť dlhé — postačí pár viet."
                  className="w-full px-4 py-3 rounded-2xl bg-cream-soft/50 border border-sage-100 focus:border-sage-400 focus:bg-cream focus:outline-none focus:ring-2 focus:ring-sage-200 transition-all duration-200 resize-none placeholder:text-ink-300"
                />
              </div>

              <label className="mt-5 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 rounded border-sage-300 text-sage-600 focus:ring-sage-400 cursor-pointer"
                />
                <span className="text-sm text-ink-500 leading-relaxed">
                  Súhlasím so spracovaním osobných údajov za účelom odpovede na
                  moju správu.
                </span>
              </label>

              <button
                type="submit"
                disabled={status !== "idle"}
                className="mt-7 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-sage-600 text-cream font-medium hover:bg-sage-700 disabled:opacity-70 disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer shadow-md shadow-sage-600/15"
              >
                {status === "idle" && (
                  <>
                    Odoslať správu
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </>
                )}
                {status === "submitting" && (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 animate-spin" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" opacity="0.25" />
                      <path d="M22 12a10 10 0 0 0-10-10" />
                    </svg>
                    Odosielam…
                  </>
                )}
                {status === "sent" && (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Správa odoslaná — ozvem sa vám
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
