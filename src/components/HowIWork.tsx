"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Prvé stretnutie",
    body:
      "Spoločne sa rozprávame o tom, čo vás privádza. Bez tlaku a bez hodnotenia. Dohodneme sa, ako budeme ďalej pokračovať.",
  },
  {
    n: "02",
    title: "Bezpečný priestor",
    body:
      "Všetko, o čom hovoríme, ostáva medzi nami. Diskrétnosť a etika sú základ — vy máte čas, pozornosť a pochopenie.",
  },
  {
    n: "03",
    title: "Spoločná cesta",
    body:
      "Postupne hľadáme to, čo vám robí dobre. Nie hotové odpovede, ale vaše vlastné riešenia, ktoré sú nosné a trvácne.",
  },
  {
    n: "04",
    title: "Otvorený koniec",
    body:
      "Spolupracujeme dovtedy, kým to dáva zmysel. Vy rozhodujete, ako často a ako dlho. Dvere ostávajú otvorené.",
  },
];

export default function HowIWork() {
  return (
    <section id="ako-pracujem" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
            Ako pracujem
          </span>
          <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
            Bez ponáhľania,{" "}
            <span className="italic text-sage-600">v tempe, ktoré vám sedí.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-700 leading-relaxed">
            Naša spolupráca je rozhovor dvoch ľudí. Nie diagnostika, nie
            škatuľky. Najprv si vytvoríme bezpečný priestor — a potom postupne
            objavujeme to, čo vás trápi i to, čo vám pomáha.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative p-7 rounded-3xl bg-cream-soft/50 hover:bg-cream-soft border border-sage-100/70 hover:border-sage-200 transition-all duration-300"
            >
              <span className="font-serif text-5xl text-sage-300 group-hover:text-sage-500 transition-colors">
                {s.n}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-sage-800">
                {s.title}
              </h3>
              <p className="mt-3 text-ink-700 leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
