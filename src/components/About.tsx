"use client";

import { motion } from "framer-motion";

const credentials = [
  {
    year: "Vzdelanie",
    title: "Magister jednoodborovej psychológie",
    place: "Filozofická fakulta UK, Bratislava",
  },
  {
    year: "Špecializácia",
    title: "Poradenská psychológia a psychoterapia",
    place: "Dlhodobý sebaskúsenostný výcvik",
  },
  {
    year: "Prax",
    title: "Viac ako 15 rokov v poradenstve",
    place: "Súkromná prax, krízová intervencia",
  },
];

export default function About() {
  return (
    <section id="o-mne" className="py-24 lg:py-32 bg-cream-soft/40 relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 -translate-y-1/2 -left-40 h-[28rem] w-[28rem] rounded-full bg-sage-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-gradient-to-br from-sage-200 via-cream-soft to-rose-soft/50 ring-1 ring-sage-200/60 shadow-xl shadow-sage-700/10">
                <svg
                  viewBox="0 0 400 500"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="portrait" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E1E8DA" />
                      <stop offset="100%" stopColor="#C5D2B8" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="500" fill="url(#portrait)" />
                  <circle cx="200" cy="190" r="70" fill="#FAF7F2" opacity="0.7" />
                  <path
                    d="M120 420c0-60 36-110 80-110s80 50 80 110z"
                    fill="#FAF7F2"
                    opacity="0.7"
                  />
                  <circle cx="200" cy="190" r="70" fill="none" stroke="#556745" strokeWidth="0.5" opacity="0.3" />
                </svg>
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-lavender-soft/60 blur-2xl"
              />
              <div className="absolute -bottom-4 -left-4 px-5 py-3 rounded-2xl bg-cream ring-1 ring-sage-200/60 shadow-md">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-500">
                  Súkromná prax
                </p>
                <p className="font-serif text-lg text-sage-800">Mgr. Dušan Grúň</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
              O mne
            </span>
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
              Som tu pre vás —{" "}
              <span className="italic text-sage-600">s pokojom a rešpektom.</span>
            </h2>

            <div className="mt-8 space-y-5 text-lg text-ink-700 leading-relaxed">
              <p>
                Volám sa Dušan a viac ako desať rokov sa venujem poradenskej
                psychológii. Pracujem v súkromnej praxi, kde ľuďom pomáham
                porozumieť tomu, čo prežívajú, a hľadať vlastné cesty k riešeniu.
              </p>
              <p className="text-ink-500">
                Nepoužívam šablóny ani rýchle rady. Každý rozhovor je iný,
                pretože každý človek je iný. Mojou úlohou je byť nablízku,
                počúvať pozorne a pomôcť vám vidieť jasnejšie.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {credentials.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="p-5 rounded-2xl bg-cream border border-sage-100"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-sage-600 font-medium">
                    {c.year}
                  </p>
                  <p className="mt-2 font-serif text-lg text-sage-800 leading-snug">
                    {c.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">{c.place}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
