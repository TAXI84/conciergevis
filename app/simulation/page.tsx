import { Container } from "@/components/container";
import { RequestForm } from "@/components/request-form";
import { isCustomerProfile } from "@/lib/profile";
import { getService } from "@/lib/services";
import { createRequest } from "./actions";

export default async function SimulationPage({ searchParams }: { searchParams: Promise<{ profile?: string; service?: string; error?: string }> }) {
  const { profile, service, error } = await searchParams;
  const profileCandidate = profile ?? null;
  const selectedProfile = isCustomerProfile(profileCandidate) ? profileCandidate : "particulier";
  const selectedService = getService(service)?.slug;
  return <main className="flex-1 py-16 sm:py-24"><Container><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Simulation</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Décrivez votre besoin</h1><p className="mt-5 text-lg leading-8 text-slate-600">Quelques informations suffisent pour créer votre demande et ouvrir un échange avec ConciergeVis.</p>{error && <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}<RequestForm action={createRequest} selectedProfile={selectedProfile} selectedService={selectedService} /></div></Container></main>;
}
