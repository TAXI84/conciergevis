import Link from "next/link";
import { Container } from "@/components/container";
import { getUrgencyLabel, RequestStatusBadge } from "@/components/status-badge";
import { getService } from "@/lib/services";
import { requireStaff } from "@/lib/staff";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const { supabase, role } = await requireStaff();
  const { data: requests } = await supabase
    .from("requests")
    .select("id, title, status, urgency, service_slug, profile_type, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <main className="flex-1 py-12 sm:py-20">
      <Container>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Espace équipe · {role}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Demandes clients</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">Traitez les demandes, mettez leur état à jour et répondez depuis chaque dossier.</p>
        {requests?.length ? <ul className="mt-10 grid gap-4">{requests.map((request) => <li key={request.id}><Link href={`/equipe/demandes/${request.id}`} className="block rounded-3xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-md"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-bold">{request.title}</p><p className="mt-2 text-sm text-slate-600">{getService(request.service_slug)?.title ?? "Service personnalisé"} · {request.profile_type} · Urgence : {getUrgencyLabel(request.urgency)}</p></div><RequestStatusBadge status={request.status} /></div><p className="mt-4 text-sm font-semibold text-teal-700">Ouvrir le dossier →</p></Link></li>)}</ul> : <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-8 text-slate-600">Aucune demande à traiter pour le moment.</div>}
      </Container>
    </main>
  );
}
