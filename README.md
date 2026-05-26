# Poradenstvo pre ľudí

Webová stránka súkromnej psychologickej praxe **Mgr. Dušan Grúň**.

**Live:** https://marosluk.github.io/

## Lokálny vývoj

```bash
npm install
npm run dev
```

Otvor http://localhost:3000

## Nasadenie na GitHub Pages

```bash
npm run deploy
```

Skript spraví static export a force-pushne `out/` do `gh-pages` branch.
GitHub Pages aktualizuje stránku do 1–2 minút.

## Tech stack

- Next.js 16 (static export)
- React 19
- Tailwind CSS v4
- Framer Motion
- TypeScript

## Štruktúra

```
src/
  app/
    layout.tsx       — root layout, Google Fonts
    page.tsx         — homepage skladá sekcie
    globals.css      — Tailwind v4 theme + farby
  components/
    Navbar.tsx
    Hero.tsx
    WhenToCome.tsx
    About.tsx
    HowIWork.tsx
    Problems.tsx
    Meetings.tsx
    Pricing.tsx
    Contact.tsx
    Footer.tsx
```
