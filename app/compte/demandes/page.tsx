import Link from "next/link";
import { Container } from "@/components/container";
import { getUrgencyLabel, RequestStatusBadge } from "@/components/status-badge";
import { requireUser } from "@/lib/auth";
import { getService } from "@/lib/services";

export const dynamic = "force-dynamic";

export default async function RequestsPage() {
  const { supabase, user } = await requireUser("/compte/demandes");
  const { data: requests } = await supabase.from("requests").select("id, title, status, urgency, service_slug, created_at").eq("customer_id", user.id).order("created_at", { ascending: false });
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Mes demandes</h1>{requests?.length ? <ul className="mt-10 grid gap-4">{requests.map((request) => <li key={request.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-bold">{request.title}</p><p className="mt-2 text-sm text-slate-600">{getService(request.service_slug)?.title ?? "Service personnalisé"} · Urgence : {getUrgencyLabel(request.urgency)}</p></div><RequestStatusBadge status={request.status} /></div></li>)}</ul> : <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-8"><p className="text-lg text-slate-600">Vous n’avez pas encore de demande.</p><Link href="/simulation" className="mt-4 inline-flex font-semibold text-teal-700">Simuler mon besoin →</Link></div>}</Container></main>;
}
