import { ContactActions } from "@/components/contact-actions";
import { PageIntro } from "@/components/page-intro";

export default function ContactPage() {
  return <PageIntro eyebrow="Contact" title="Parlons de votre demande"><p>Choisissez le canal qui vous convient. Le formulaire de contact complet sera intégré dans une prochaine mission.</p><ContactActions className="mt-8" /></PageIntro>;
}
