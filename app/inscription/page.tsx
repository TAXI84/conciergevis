import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function InscriptionPage() {
  return <PageIntro eyebrow="Espace client" title="Créer votre compte"><p>Le parcours d’inscription sera connecté à Supabase Auth dans la suite du MVP.</p><Link href="/connexion" className="mt-8 inline-flex font-semibold text-teal-700">Déjà inscrit ? Se connecter →</Link></PageIntro>;
}
