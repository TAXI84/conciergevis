import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";

const serviceNames: Record<string, string> = { "assistance-quotidienne": "Assistance quotidienne", "gestion-locative": "Gestion locative", "services-entreprises": "Services aux entreprises" };

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = serviceNames[slug];
  if (!name) notFound();
  return <PageIntro eyebrow="Service" title={name}><p>Cette page est prête à accueillir la présentation détaillée, les critères d’éligibilité et le parcours de demande.</p><Link href="/simulation" className="mt-8 inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">Simuler mon besoin</Link></PageIntro>;
}
