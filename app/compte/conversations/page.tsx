import { Container } from "@/components/container";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function ConversationsPage() {
  const { supabase, user } = await requireUser();
  const { data: conversations } = await supabase.from("conversations").select("id, subject, status, updated_at").eq("customer_id", user.id).order("updated_at", { ascending: false });
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Conversations</h1>{conversations?.length ? <ul className="mt-10 grid gap-4">{conversations.map((item) => <li key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5"><p className="font-bold">{item.subject}</p><p className="mt-2 text-sm text-slate-600">Statut : {item.status}</p></li>)}</ul> : <p className="mt-6 text-lg text-slate-600">Aucune conversation pour le moment.</p>}</Container></main>;
}
