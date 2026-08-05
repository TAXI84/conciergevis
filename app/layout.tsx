import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "ConciergeVis", template: "%s | ConciergeVis" },
  description: "Services personnalisés, simulations et suivi de vos demandes avec ConciergeVis.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body className="flex min-h-screen flex-col"><SiteHeader />{children}<SiteFooter /></body></html>;
}
