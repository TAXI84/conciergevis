import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ConversationStatusBadge, getUrgencyLabel, RequestStatusBadge } from "@/components/status-badge";
import { SubmitButton } from "@/components/submit-button";
import { getService } from "@/lib/services";
import { requireStaff } from "@/lib/staff";
import { sendStaffMessage, updateRequestStatus } from "../../actions";

export const dynamic = "force-dynamic";

type TeamRequestPageProps = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> };

export default async function TeamRequestPage({ params, searchParams }: TeamRequestPageProps) {
  const [{ id }, { error, message }, { supabase }] = await Promise.all([params, searchParams, requireStaff()]);
  const { data: request } = await supabase.from("requests").select("id, customer_id, title, description, status, urgency, contact_preference, service_slug, profile_type, details, created_at").eq("id", id).single();
  if (!request) notFound();

  const [{ data: customer }, { data: conversation }] = await Promise.all([
    supabase.from("profiles").select("full_name, company_name, phone").eq("id", request.customer_id).single(),
    supabase.from("conversations").select("id, status, subject").eq("request_id", request.id).maybeSingle(),
  ]);
  const { data: messages } = conversation ? await supabase.from("conversation_messages").select("id, author_id, body, created_at").eq("conversation_id", conversation.id).order("created_at", { ascending: true }) : { data: [] };

  return (
    <main className="flex-1 py-12 sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Link href="/equipe" className="text-sm font-semibold text-teal-700">← Toutes les demandes</Link>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Dossier client</p><h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{request.title}</h1></div><RequestStatusBadge status={request.status} /></div>
          {error ? <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p> : null}
          {message ? <p className="mt-6 rounded-2xl bg-teal-50 p-4 text-sm font-medium text-teal-900">{message}</p> : null}
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]"><section className="rounded-3xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold">Besoin transmis</h2><p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">{request.description}</p><dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="font-semibold text-slate-500">Service</dt><dd>{getService(request.service_slug)?.title ?? "Service personnalisé"}</dd></div><div><dt className="font-semibold text-slate-500">Urgence</dt><dd>{getUrgencyLabel(request.urgency)}</dd></div><div><dt className="font-semibold text-slate-500">Canal préféré</dt><dd>{request.contact_preference}</dd></div><div><dt className="font-semibold text-slate-500">Profil</dt><dd>{request.profile_type}</dd></div></dl></section><aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6"><h2 className="text-xl font-bold">Client</h2><dl className="mt-4 grid gap-3 text-sm"><div><dt className="font-semibold text-slate-500">Nom</dt><dd>{customer?.full_name || "Non renseigné"}</dd></div><div><dt className="font-semibold text-slate-500">Organisation</dt><dd>{customer?.company_name || "Non renseignée"}</dd></div><div><dt className="font-semibold text-slate-500">Téléphone</dt><dd>{customer?.phone || "Non renseigné"}</dd></div></dl></aside></div>
          <form action={updateRequestStatus} className="mt-5 flex flex-wrap items-end gap-4 rounded-3xl border border-slate-200 bg-white p-5"><input type="hidden" name="requestId" value={request.id} /><label className="grid gap-2 text-sm font-semibold">Statut<select name="status" defaultValue={request.status} className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal"><option value="submitted">Envoyée</option><option value="in_progress">En cours</option><option value="completed">Terminée</option><option value="cancelled">Annulée</option></select></label><SubmitButton idleLabel="Mettre à jour" pendingLabel="Mise à jour…" /></form>
          {conversation ? <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">Conversation · {conversation.subject}</h2><ConversationStatusBadge status={conversation.status} /></div><div className="mt-6 grid gap-4">{messages?.map((item) => <article key={item.id} className={item.author_id === request.customer_id ? "mr-auto max-w-[88%] rounded-3xl rounded-bl-md bg-slate-100 p-5 text-slate-800" : "ml-auto max-w-[88%] rounded-3xl rounded-br-md bg-teal-700 p-5 text-white"}><p className="text-xs font-bold uppercase tracking-wide opacity-70">{item.author_id === request.customer_id ? "Client" : "ConciergeVis"}</p><p className="mt-2 leading-7">{item.body}</p></article>)}</div><form action={sendStaffMessage} className="mt-6 grid gap-4"><input type="hidden" name="requestId" value={request.id} /><input type="hidden" name="conversationId" value={conversation.id} /><label className="grid gap-2 text-sm font-semibold">Répondre au client<textarea required name="body" rows={4} maxLength={10000} className="rounded-2xl border border-slate-300 p-4 font-normal outline-none focus:border-teal-700" placeholder="Écrivez une réponse claire et actionnable…" /></label><div><SubmitButton idleLabel="Envoyer la réponse" pendingLabel="Envoi…" /></div></form></section> : null}
        </div>
      </Container>
    </main>
  );
}
