import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { getService } from "@/lib/services";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <PageIntro eyebrow="Service" title={service.title}><p>{service.description} Répondez à quelques questions pour transmettre une demande structurée à ConciergeVis.</p><Link href={`/simulation?service=${service.slug}`} className="mt-8 inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">Simuler mon besoin</Link></PageIntro>;
}
