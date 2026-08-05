import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function ConnexionPage() {
  return <PageIntro eyebrow="Espace client" title="Connexion"><p>L’authentification Supabase sera activée lors d’une prochaine mission. Les clients techniques sont déjà prêts.</p><Link href="/inscription" className="mt-8 inline-flex font-semibold text-teal-700">Créer un compte →</Link></PageIntro>;
}
