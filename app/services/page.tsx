import Link from "next/link";
import { Container } from "@/components/container";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Catalogue</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Nos services</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Choisissez un service puis décrivez votre besoin pour obtenir un suivi personnalisé.</p><div className="mt-10 grid gap-5 md:grid-cols-3">{services.map((service) => <article key={service.slug} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"><h2 className="text-xl font-bold">{service.title}</h2><p className="mt-3 leading-7 text-slate-600">{service.description}</p><div className="mt-6 flex flex-wrap gap-4"><Link href={`/services/${service.slug}`} className="font-semibold text-teal-700">Détails →</Link><Link href={`/simulation?service=${service.slug}`} className="font-semibold text-slate-700">Simuler</Link></div></article>)}</div></Container></main>;
}
