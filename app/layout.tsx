import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import CookieBanner from "./components/CookieBanner";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arqinova AI | Arquitetura e Interiores de Alto Padrão",
  description:
    "Projetamos espaços que unem sofisticação, funcionalidade e exclusividade. Arquitetura e interiores modernos para transformar ambientes em experiências únicas.",
  keywords:
    "arquitetura, interiores, design de interiores, alto padrão, luxo, projetos exclusivos, Arqinova AI",
  openGraph: {
    title: "Arqinova AI | Arquitetura e Interiores de Alto Padrão",
    description:
      "Projetamos espaços que unem sofisticação, funcionalidade e exclusividade.",
    type: "website",
    locale: "pt_BR",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${inter.variable} ${montserrat.variable}`}
    >
      <body className="bg-deep-black text-cream antialiased">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
