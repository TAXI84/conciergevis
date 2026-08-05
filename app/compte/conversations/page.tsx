import { Container } from "@/components/container";
import { ConversationStatusBadge } from "@/components/status-badge";
import Link from "next/link";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function ConversationsPage() {
  const { supabase, user } = await requireUser("/compte/conversations");
  const { data: conversations } = await supabase.from("conversations").select("id, subject, status, updated_at").eq("customer_id", user.id).order("updated_at", { ascending: false });
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Conversations</h1>{conversations?.length ? <ul className="mt-10 grid gap-4">{conversations.map((item) => <li key={item.id}><Link href={`/compte/conversations/${item.id}`} className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-md"><div className="flex items-center justify-between gap-4"><p className="font-bold">{item.subject}</p><ConversationStatusBadge status={item.status} /></div><p className="mt-3 text-sm font-semibold text-teal-700">Ouvrir la conversation →</p></Link></li>)}</ul> : <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-8"><p className="text-lg text-slate-600">Aucune conversation pour le moment.</p><Link href="/simulation" className="mt-4 inline-flex font-semibold text-teal-700">Créer une demande →</Link></div>}</Container></main>;
}
