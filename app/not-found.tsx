import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function NotFound() {
  return <PageIntro eyebrow="Erreur 404" title="Cette page n’existe pas"><Link href="/" className="font-semibold text-teal-700">Revenir à l’accueil →</Link></PageIntro>;
}
