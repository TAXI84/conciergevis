import { PageIntro } from "@/components/page-intro";

export default async function SimulationPage({ searchParams }: { searchParams: Promise<{ profile?: string }> }) {
  const { profile } = await searchParams;
  return <PageIntro eyebrow="Simulation" title="Décrivez votre besoin"><p>Le simulateur métier sera ajouté prochainement. Votre profil{profile ? <> <strong>{profile}</strong></> : ""} est déjà transmis dans l’URL pour préremplir le futur formulaire.</p></PageIntro>;
}
