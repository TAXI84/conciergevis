"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/staff";
import type { RequestStatus } from "@/types";

const requestStatuses = new Set<RequestStatus>(["submitted", "in_progress", "completed", "cancelled"]);
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function updateRequestStatus(formData: FormData) {
  const requestId = String(formData.get("requestId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!uuidPattern.test(requestId) || !requestStatuses.has(status as RequestStatus)) redirect("/equipe");

  const { supabase } = await requireStaff();
  const { error } = await supabase.from("requests").update({ status: status as RequestStatus }).eq("id", requestId);
  if (error) redirect(`/equipe/demandes/${requestId}?error=${encodeURIComponent("Le statut n’a pas pu être mis à jour.")}`);

  revalidatePath("/equipe");
  revalidatePath(`/equipe/demandes/${requestId}`);
  redirect(`/equipe/demandes/${requestId}?message=${encodeURIComponent("Statut mis à jour.")}`);
}

export async function sendStaffMessage(formData: FormData) {
  const requestId = String(formData.get("requestId") ?? "");
  const conversationId = String(formData.get("conversationId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!uuidPattern.test(requestId) || !uuidPattern.test(conversationId) || body.length < 1 || body.length > 10000) redirect("/equipe");

  const { supabase, user } = await requireStaff();
  const { error } = await supabase.from("conversation_messages").insert({ conversation_id: conversationId, author_id: user.id, body });
  if (error) redirect(`/equipe/demandes/${requestId}?error=${encodeURIComponent("Le message n’a pas pu être envoyé.")}`);

  revalidatePath(`/equipe/demandes/${requestId}`);
  redirect(`/equipe/demandes/${requestId}?message=${encodeURIComponent("Réponse envoyée.")}`);
}
