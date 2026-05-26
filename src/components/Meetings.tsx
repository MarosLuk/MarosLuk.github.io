"use client";

import { motion } from "framer-motion";

const meetings = [
  {
    title: "Úvodné stretnutie",
    duration: "50 min",
    body:
      "Spoznáme sa a porozprávame o tom, čo vás trápi. Dohodneme sa, ako by mohla naša spolupráca vyzerať.",
  },
  {
    title: "Individuálne konzultácie",
    duration: "50 min",
    body:
      "Pravidelné rozhovory v intervale, ktorý si spolu nastavíme. Zvyčajne raz týždenne alebo raz za dva týždne.",
  },
  {
    title: "Online stretnutia",
    duration: "50 min",
    body:
      "Ak nemôžete prísť osobne, môžeme sa stretnúť cez bezpečné videohovorové spojenie.",
  },
];

export default function Meetings() {
  return (
    <section id="stretnutia" className="py-24 lg:py-32 relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-rose-soft/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 lg:sticky lg:top-32 self-start"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
              Stretnutia
            </span>
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
              Forma, ktorá{" "}
              <span className="italic text-sage-600">vám vyhovuje.</span>
            </h2>
            <p className="mt-6 text-lg text-ink-700 leading-relaxed">
              Prvé stretnutie je zoznamovacie — venujeme sa tomu, čo vás
              privádza, a spolu hľadáme spôsob, ako by sme mohli ďalej
              pokračovať. Žiadne záväzky.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-sage-50 border border-sage-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-sage-600"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span className="text-sm text-ink-700">
                Stretnutia po predchádzajúcej dohode
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-4">
            {meetings.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-7 lg:p-8 rounded-3xl bg-cream border border-sage-100 hover:border-sage-300 hover:bg-sage-50/30 transition-colors duration-300"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl lg:text-3xl text-sage-800">
                    {m.title}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.18em] text-sage-600 font-medium px-3 py-1 rounded-full bg-sage-50">
                    {m.duration}
                  </span>
                </div>
                <p className="mt-4 text-ink-700 leading-relaxed">{m.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
