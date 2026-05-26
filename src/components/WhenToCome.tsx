"use client";

import { motion } from "framer-motion";

const reasons = [
  "Cítite, že vás niečo dlhšie ťaží a neviete, ako z toho von.",
  "Prežívate úzkosť, smútok alebo stratu vnútorného pokoja.",
  "Vzťahy s blízkymi prestávajú prinášať to, čo predtým.",
  "Hľadáte odpovede na otázky o sebe samom.",
  "Potrebujete bezpečný priestor, kde môžete byť úprimní.",
  "Jednoducho cítite, že je správny čas.",
];

export default function WhenToCome() {
  return (
    <section id="kedy-prist" className="py-24 lg:py-32 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
                Kedy prísť?
              </span>
              <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
                Vtedy, keď to{" "}
                <span className="italic text-sage-600">cítite</span> sami.
              </h2>
              <p className="mt-6 text-lg text-ink-700 leading-relaxed">
                Neexistuje „správny“ moment ani dosť veľký dôvod, ktorý by mal
                rozhodovať. Príďte vtedy, keď to považujete za potrebné — či už
                je to zložitá situácia, alebo len potreba pomenovať to, čo
                prežívate.
              </p>
              <p className="mt-4 text-base text-ink-500 leading-relaxed italic">
                Niekedy sa zdá, že problém je „príliš malý“ alebo „príliš veľký“.
                Žiadne z toho neplatí — dôležité je vaše prežívanie.
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid sm:grid-cols-2 gap-3">
              {reasons.map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group p-6 rounded-2xl bg-cream-soft/60 hover:bg-sage-50 border border-sage-100/70 hover:border-sage-200 transition-colors duration-300"
                >
                  <div className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 h-8 w-8 rounded-full bg-sage-100 group-hover:bg-sage-200 flex items-center justify-center transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 text-sage-700"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <p className="text-ink-700 leading-relaxed">{r}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
