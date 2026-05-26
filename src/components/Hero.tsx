"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="uvod"
      className="relative pt-32 lg:pt-40 pb-24 lg:pb-32 overflow-hidden grain"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-sage-100/60 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-[28rem] w-[28rem] rounded-full bg-rose-soft/40 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-lavender-soft/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage-50 border border-sage-100 text-sage-700 text-xs uppercase tracking-[0.18em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
            Súkromná psychologická prax
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl text-sage-800 leading-[1.05] tracking-tight"
          >
            Vitajte na mojej{" "}
            <span className="italic text-sage-600">stránke.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 text-lg lg:text-xl text-ink-700 leading-relaxed max-w-2xl"
          >
            Možno sa dá súhlasiť s tvrdením, že život je niekedy veľmi pestrý.
            Prežívame radosť, sklamanie, nadšenie, únavu, úzkosť… Niekedy nám
            tieto pocity ako keby zabraňovali v zmysluplnom prežívaní nášho
            života.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 text-base lg:text-lg text-ink-500 leading-relaxed max-w-2xl"
          >
            Mnohé veci dokážeme zvládnuť sami alebo s podporou blízkych. Inokedy
            však pomôže rozhovor s človekom, ktorý vás bezpečne prevedie tým, čo
            práve prežívate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-sage-600 text-cream font-medium hover:bg-sage-700 transition-colors duration-200 cursor-pointer shadow-md shadow-sage-600/10"
            >
              Objednať konzultáciu
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#o-mne"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-transparent border border-sage-300 text-sage-700 font-medium hover:bg-sage-50 transition-colors duration-200 cursor-pointer"
            >
              Spoznať bližšie
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-6 text-sm text-ink-500"
          >
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-sage-600"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              0948 610 991
            </div>
            <div className="h-4 w-px bg-sage-200" />
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-sage-600"
                aria-hidden="true"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6L12 13 2 6" />
              </svg>
              posta@poradenstvopreludi.sk
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-sage-100 via-cream-soft to-rose-soft/60 ring-1 ring-sage-200/60 shadow-2xl shadow-sage-700/10">
            <svg
              viewBox="0 0 400 500"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="g1" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#C5D2B8" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#E8D5D0" stopOpacity="0.3" />
                </radialGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A6B894" />
                  <stop offset="100%" stopColor="#B8A8C9" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="160" fill="url(#g1)" />
              <path
                d="M200 90c-30 60-90 90-90 150 0 50 40 90 90 90s90-40 90-90c0-60-60-90-90-150z"
                fill="url(#g2)"
                opacity="0.55"
              />
              <circle cx="200" cy="200" r="60" fill="#FAF7F2" opacity="0.6" />
              <path
                d="M155 200c0-25 20-45 45-45s45 20 45 45-20 45-45 45-45-20-45-45z"
                fill="none"
                stroke="#556745"
                strokeWidth="1"
                opacity="0.4"
              />
            </svg>

            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream/85 backdrop-blur-sm p-5 ring-1 ring-sage-200/50">
              <p className="font-serif italic text-sage-800 text-lg leading-snug">
                „Niekedy stačí, aby vás niekto vypočul s plnou pozornosťou.“
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink-500">
                Mgr. Dušan Grúň
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-rose-soft/70 blur-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
