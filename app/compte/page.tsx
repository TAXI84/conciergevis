import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function AccountPage() {
  return <PageIntro eyebrow="Mon compte" title="Votre espace ConciergeVis"><p>Retrouvez bientôt ici vos informations, demandes et préférences.</p><Link href="/compte/conversations" className="mt-8 inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">Voir mes conversations</Link></PageIntro>;
}
