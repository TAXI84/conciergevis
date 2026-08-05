import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ConversationStatusBadge } from "@/components/status-badge";
import { SubmitButton } from "@/components/submit-button";
import { requireUser } from "@/lib/auth";
import { sendMessage } from "./actions";

export const dynamic = "force-dynamic";

export default async function ConversationPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string; sent?: string; error?: string }> }) {
  const { id } = await params;
  const feedback = await searchParams;
  const { supabase, user } = await requireUser(`/compte/conversations/${id}`);
  const { data: conversation } = await supabase.from("conversations").select("id, subject, status, updated_at, conversation_messages(id, body, created_at, author_id)").eq("id", id).eq("customer_id", user.id).order("created_at", { referencedTable: "conversation_messages", ascending: true }).single();
  if (!conversation) notFound();

  return <main className="flex-1 py-12 sm:py-20"><Container><div className="mx-auto max-w-3xl"><Link href="/compte/conversations" className="text-sm font-semibold text-teal-700">← Toutes les conversations</Link><div className="mt-6 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Conversation</p><h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{conversation.subject}</h1></div><ConversationStatusBadge status={conversation.status} /></div>{feedback.created && <p className="mt-6 rounded-2xl bg-teal-50 p-4 text-sm font-medium text-teal-900">Votre demande a été créée. Nous pouvons maintenant échanger ici.</p>}{feedback.sent && <p className="mt-6 rounded-2xl bg-teal-50 p-4 text-sm font-medium text-teal-900">Message envoyé.</p>}{feedback.error && <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{feedback.error}</p>}<div className="mt-8 grid gap-4">{conversation.conversation_messages.map((message) => { const isCustomer = message.author_id === user.id; return <article key={message.id} className={isCustomer ? "ml-auto max-w-[88%] rounded-3xl rounded-br-md bg-teal-700 p-5 text-white" : "mr-auto max-w-[88%] rounded-3xl rounded-bl-md bg-slate-100 p-5 text-slate-800"}><p className="text-xs font-bold uppercase tracking-wide opacity-70">{isCustomer ? "Vous" : "ConciergeVis"}</p><p className="mt-2 leading-7">{message.body}</p><time className="mt-3 block text-xs opacity-70">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(message.created_at))}</time></article>; })}</div><form action={sendMessage} className="mt-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-5"><input type="hidden" name="conversationId" value={conversation.id} /><label className="grid gap-2 text-sm font-semibold">Votre message<textarea required name="body" rows={4} maxLength={10000} className="rounded-2xl border border-slate-300 p-4 font-normal outline-none focus:border-teal-700" placeholder="Écrivez votre message…" /></label><div><SubmitButton idleLabel="Envoyer le message" /></div></form></div></Container></main>;
}
