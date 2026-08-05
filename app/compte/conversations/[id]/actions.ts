"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function sendMessage(formData: FormData) {
  const conversationId = String(formData.get("conversationId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!uuidPattern.test(conversationId) || body.length < 1 || body.length > 10000) redirect("/compte/conversations");

  const { supabase, user } = await requireUser(`/compte/conversations/${conversationId}`);
  const { error } = await supabase.from("conversation_messages").insert({ conversation_id: conversationId, author_id: user.id, body });
  if (error) redirect(`/compte/conversations/${conversationId}?error=${encodeURIComponent("Le message n’a pas pu être envoyé.")}`);

  revalidatePath(`/compte/conversations/${conversationId}`);
  redirect(`/compte/conversations/${conversationId}?sent=1`);
}
