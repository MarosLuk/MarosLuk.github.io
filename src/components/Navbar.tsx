"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#uvod", label: "Úvod" },
  { href: "#o-mne", label: "O mne" },
  { href: "#ako-pracujem", label: "Ako pracujem" },
  { href: "#problemy", label: "Druhy problémov" },
  { href: "#stretnutia", label: "Stretnutia" },
  { href: "#cennik", label: "Cenník" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-sage-100/60 shadow-[0_1px_30px_-20px_rgba(67,79,55,0.25)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#uvod" className="group flex items-center gap-3 cursor-pointer">
          <span
            aria-hidden="true"
            className="relative h-9 w-9 rounded-full bg-sage-200/70 ring-1 ring-sage-300/50 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-sage-700"
              strokeWidth="1.6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s-7-4.35-7-10a4.5 4.5 0 0 1 8-2.83A4.5 4.5 0 0 1 19 11c0 5.65-7 10-7 10z" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-[1.15rem] text-sage-800 tracking-tight">
              Poradenstvo pre ľudí
            </span>
            <span className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
              Mgr. Dušan Grúň
            </span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-4 py-2 text-sm text-ink-700 hover:text-sage-700 transition-colors duration-200 rounded-full hover:bg-sage-50 cursor-pointer"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage-600 text-cream text-sm font-medium hover:bg-sage-700 transition-colors duration-200 cursor-pointer shadow-sm"
          >
            Objednať sa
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
        </div>

        <button
          type="button"
          aria-label="Otvoriť menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden h-11 w-11 rounded-full flex items-center justify-center text-ink-700 hover:bg-sage-50 transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-cream/95 backdrop-blur-md border-t border-sage-100"
          >
            <ul className="px-6 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-ink-700 hover:bg-sage-50 hover:text-sage-700 transition-colors cursor-pointer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#kontakt"
                  onClick={() => setOpen(false)}
                  className="block text-center px-5 py-3 rounded-full bg-sage-600 text-cream font-medium cursor-pointer"
                >
                  Objednať sa
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
