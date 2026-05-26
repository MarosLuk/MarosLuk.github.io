export default function Footer() {
  return (
    <footer className="border-t border-sage-100 bg-cream-soft/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-9 w-9 rounded-full bg-sage-200/70 ring-1 ring-sage-300/50 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-sage-700" strokeWidth="1.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-4.35-7-10a4.5 4.5 0 0 1 8-2.83A4.5 4.5 0 0 1 19 11c0 5.65-7 10-7 10z" />
                </svg>
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg text-sage-800">
                  Poradenstvo pre ľudí
                </span>
                <span className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-500">
                  Mgr. Dušan Grúň
                </span>
              </div>
            </div>
            <p className="mt-5 text-ink-500 leading-relaxed max-w-md">
              Bezpečný priestor pre rozhovor, sebapoznanie a hľadanie vlastných
              riešení. Súkromná psychologická prax.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-sage-600 font-medium">
              Kontakt
            </p>
            <ul className="mt-4 space-y-2 text-ink-700">
              <li>
                <a href="tel:+421948610991" className="hover:text-sage-700 transition-colors cursor-pointer">
                  0948 610 991
                </a>
              </li>
              <li>
                <a href="mailto:posta@poradenstvopreludi.sk" className="hover:text-sage-700 transition-colors cursor-pointer break-all">
                  posta@poradenstvopreludi.sk
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-sage-600 font-medium">
              Navigácia
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-ink-700">
              <li><a href="#uvod" className="hover:text-sage-700 transition-colors cursor-pointer">Úvod</a></li>
              <li><a href="#o-mne" className="hover:text-sage-700 transition-colors cursor-pointer">O mne</a></li>
              <li><a href="#ako-pracujem" className="hover:text-sage-700 transition-colors cursor-pointer">Ako pracujem</a></li>
              <li><a href="#problemy" className="hover:text-sage-700 transition-colors cursor-pointer">Problémy</a></li>
              <li><a href="#stretnutia" className="hover:text-sage-700 transition-colors cursor-pointer">Stretnutia</a></li>
              <li><a href="#cennik" className="hover:text-sage-700 transition-colors cursor-pointer">Cenník</a></li>
              <li><a href="#kontakt" className="hover:text-sage-700 transition-colors cursor-pointer">Kontakt</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-sage-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-500">
          <p>© {new Date().getFullYear()} Poradenstvo pre ľudí. Všetky práva vyhradené.</p>
          <p className="italic">S pokojom a rešpektom.</p>
        </div>
      </div>
    </footer>
  );
}
