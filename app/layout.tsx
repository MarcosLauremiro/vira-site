import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/config";
import "./globals.css";

/** Mesmas fontes do app: Baloo 2 (com métricas ajustadas) e Figtree */
const display = localFont({ src: "../fonts/ViraDisplay-ExtraBold.ttf", weight: "800", variable: "--font-display", display: "swap" });
const body = localFont({
  src: [
    { path: "../fonts/Figtree_500Medium.ttf", weight: "500" },
    { path: "../fonts/Figtree_700Bold.ttf", weight: "700" },
    { path: "../fonts/Figtree_800ExtraBold.ttf", weight: "800" },
  ],
  variable: "--font-body",
  display: "swap",
});

const description = "Desafios, verdades e votações pra jogar na roda, com os amigos, no date ou a dois. 17 baralhos, 3 grátis. Só pra maiores de 18.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Vira! O jogo de cartas da roda", template: "%s · Vira!" },
  description,
  openGraph: { title: "Vira! O jogo de cartas da roda", description, locale: "pt_BR", type: "website", siteName: "Vira!" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#FFD60A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
