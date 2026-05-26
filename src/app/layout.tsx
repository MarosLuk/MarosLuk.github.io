import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poradenstvo pre ľudí — Mgr. Dušan Grúň",
  description:
    "Súkromná psychologická poradňa. Bezpečný priestor pre rozhovor, sebapoznanie a hľadanie riešení. Mgr. Dušan Grúň.",
  openGraph: {
    title: "Poradenstvo pre ľudí — Mgr. Dušan Grúň",
    description: "Súkromná psychologická poradňa. Bezpečný priestor pre rozhovor a sebapoznanie.",
    type: "website",
    locale: "sk_SK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Nunito+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
