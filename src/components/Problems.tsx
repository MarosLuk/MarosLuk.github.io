"use client";

import { motion } from "framer-motion";

type Icon = (props: { className?: string }) => React.ReactNode;

const Heart: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const Cloud: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M17.5 19a4.5 4.5 0 1 0 0-9c-.5-3.5-3.5-6-7-6a7 7 0 0 0-6.5 9.5A4 4 0 0 0 6 19h11.5z" />
  </svg>
);
const Users: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const Spark: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 2v6M12 16v6M2 12h6M16 12h6M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" />
  </svg>
);
const Sun: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);
const Path: Icon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 6l6 0M9 12l6 0M9 18l6 0" />
    <circle cx="5" cy="6" r="1.5" />
    <circle cx="5" cy="12" r="1.5" />
    <circle cx="5" cy="18" r="1.5" />
  </svg>
);

const problems = [
  {
    icon: Cloud,
    title: "Úzkosti a napätie",
    desc: "Pretrvávajúci pocit obáv, panických stavov či vnútorného nepokoja.",
  },
  {
    icon: Heart,
    title: "Smútok a strata",
    desc: "Spracovanie smútku, straty blízkeho človeka alebo veľkej životnej zmeny.",
  },
  {
    icon: Users,
    title: "Vzťahové ťažkosti",
    desc: "Partnerské, rodinné či pracovné vzťahy, ktoré prestávajú dávať pokoj.",
  },
  {
    icon: Sun,
    title: "Vyhorenie a únava",
    desc: "Dlhodobé vyčerpanie, strata motivácie a chuti do bežných činností.",
  },
  {
    icon: Spark,
    title: "Životné rozhodnutia",
    desc: "Otázky o smerovaní, kariére, vzťahoch — všetko, čo žiada premyslenie.",
  },
  {
    icon: Path,
    title: "Sebapoznanie",
    desc: "Túžba porozumieť sebe samému, svojim hraniciam a vlastnej hodnote.",
  },
];

export default function Problems() {
  return (
    <section id="problemy" className="py-24 lg:py-32 bg-cream-soft/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-sage-600 font-medium">
              Druhy problémov
            </span>
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-sage-800 leading-tight">
              S čím{" "}
              <span className="italic text-sage-600">vám viem pomôcť.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 text-ink-500 leading-relaxed"
          >
            Témy nižšie sú orientačné. Ak nenájdete tú svoju, neváhajte sa
            ozvať — spolu zistíme, či a ako vám viem byť nápomocný.
          </motion.p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group p-7 rounded-3xl bg-cream border border-sage-100 hover:border-sage-300 hover:bg-sage-50/40 transition-colors duration-300"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700 group-hover:bg-sage-200 transition-colors">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-sage-800">
                {p.title}
              </h3>
              <p className="mt-3 text-ink-700 leading-relaxed">{p.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
