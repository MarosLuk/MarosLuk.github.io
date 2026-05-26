"use client";

import { motion } from "framer-motion";

const prices = [
  {
    name: "Úvodné stretnutie",
    price: "40 €",
    duration: "50 minút",
    features: [
      "Vzájomné zoznámenie",
      "Predstavenie vašej situácie",
      "Dohoda o ďalšej spolupráci",
    ],
    accent: false,
  },
  {
    name: "Individuálna konzultácia",
    price: "45 €",
    duration: "50 minút",
    features: [
      "Osobné stretnutie",
      "Pravidelná spolupráca",
      "Flexibilné termíny",
    ],
    accent: true,
  },
  {
    name: "Online konzultácia",
    price: "45 €",
    duration: "50 minút",
    features: [
      "Bezpečný videohovor",
      "Kdekoľvek na Slovensku",
      "Rovnaká pozornosť",
    ],
    accent: false,
  },
];

export default function Pricing() {
  return (
    <section id="cennik" className="py-24 lg:py-32 bg-cream-soft/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
            Cenník
          </span>
          <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
            Transparentne a{" "}
            <span className="italic text-sage-600">bez prekvapení.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-700 leading-relaxed">
            Ceny zahŕňajú celkový čas stretnutia. Platba prebieha v hotovosti
            alebo prevodom na účet. V prípade ťažšej finančnej situácie sa
            môžeme dohodnúť individuálne.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {prices.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all duration-300 ${
                p.accent
                  ? "bg-sage-700 text-cream border-sage-700 shadow-xl shadow-sage-700/20"
                  : "bg-cream border-sage-100 hover:border-sage-300"
              }`}
            >
              {p.accent && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-rose-warm text-cream text-xs uppercase tracking-[0.18em] font-medium">
                  Najčastejšie
                </span>
              )}
              <h3
                className={`font-serif text-2xl ${
                  p.accent ? "text-cream" : "text-sage-800"
                }`}
              >
                {p.name}
              </h3>
              <div className="mt-5 flex items-baseline gap-2">
                <span
                  className={`font-serif text-5xl ${
                    p.accent ? "text-cream" : "text-sage-700"
                  }`}
                >
                  {p.price}
                </span>
                <span
                  className={`text-sm ${
                    p.accent ? "text-sage-200" : "text-ink-500"
                  }`}
                >
                  / {p.duration}
                </span>
              </div>

              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                        p.accent ? "text-sage-200" : "text-sage-500"
                      }`}
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span
                      className={
                        p.accent ? "text-cream/90" : "text-ink-700"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#kontakt"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-colors duration-200 cursor-pointer ${
                  p.accent
                    ? "bg-cream text-sage-800 hover:bg-cream-soft"
                    : "bg-sage-100 text-sage-800 hover:bg-sage-200"
                }`}
              >
                Objednať
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
