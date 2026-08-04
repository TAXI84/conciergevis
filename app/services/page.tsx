import Link from "next/link";
import { Container } from "@/components/container";

const services = [
  { slug: "assistance-quotidienne", title: "Assistance quotidienne", description: "Un point d’entrée simple pour organiser vos besoins courants." },
  { slug: "gestion-locative", title: "Gestion locative", description: "Des demandes centralisées pour votre logement ou votre parc." },
  { slug: "services-entreprises", title: "Services aux entreprises", description: "Des interventions pensées pour vos locaux et vos équipes." },
];

export default function ServicesPage() {
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Catalogue</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Nos services</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Une première sélection de catégories. Le catalogue détaillé sera enrichi dans les prochaines missions.</p><div className="mt-10 grid gap-5 md:grid-cols-3">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"><h2 className="text-xl font-bold">{service.title}</h2><p className="mt-3 leading-7 text-slate-600">{service.description}</p><span className="mt-6 inline-block font-semibold text-teal-700">En savoir plus →</span></Link>)}</div></Container></main>;
}
