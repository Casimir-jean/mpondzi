import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MPONZI — Votre activité mérite sa boutique en ligne",
  description: "Créez une boutique en ligne professionnelle, présentez vos produits et recevez vos commandes avec MPONZI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
