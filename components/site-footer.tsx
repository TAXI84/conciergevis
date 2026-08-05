import Link from "next/link";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 py-10 text-slate-300">
      <Container className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div><p className="text-lg font-bold text-white">ConciergeVis</p><p className="mt-2 max-w-md text-sm">Le bon service, au bon moment, avec un suivi simple et humain.</p></div>
        <div className="flex flex-wrap gap-5 text-sm"><Link href="/contact" className="hover:text-white">Contact</Link><Link href="/connexion" className="hover:text-white">Connexion</Link><Link href="/inscription" className="hover:text-white">Inscription</Link></div>
      </Container>
    </footer>
  );
}
