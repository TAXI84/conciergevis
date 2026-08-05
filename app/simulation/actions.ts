"use server";

import { redirect } from "next/navigation";
import { isCustomerProfile } from "@/lib/profile";
import { getService } from "@/lib/services";
import { requireUser } from "@/lib/auth";

const urgencies = new Set(["low", "normal", "high", "urgent"]);
const contactPreferences = new Set(["email", "phone", "whatsapp"]);

export async function createRequest(formData: FormData) {
  const profileValue = String(formData.get("profileType") ?? "");
  const serviceSlug = String(formData.get("serviceSlug") ?? "");
  const returnToSimulation = `/simulation?profile=${encodeURIComponent(profileValue)}&service=${encodeURIComponent(serviceSlug)}`;
  const { supabase } = await requireUser(returnToSimulation);
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const urgency = String(formData.get("urgency") ?? "normal");
  const contactPreference = String(formData.get("contactPreference") ?? "email");

  if (!isCustomerProfile(profileValue) || !getService(serviceSlug) || title.length < 3 || description.length < 10 || !urgencies.has(urgency) || !contactPreferences.has(contactPreference)) {
    redirect(`/simulation?error=${encodeURIComponent("Certains champs sont invalides. Vérifiez votre saisie.")}`);
  }

  const details = {
    location: String(formData.get("location") ?? "").trim().slice(0, 120),
    property_type: String(formData.get("propertyType") ?? "").trim().slice(0, 120),
  };

  const { data, error } = await supabase.rpc("create_request_with_conversation", {
    p_profile_type: profileValue,
    p_service_slug: serviceSlug,
    p_title: title.slice(0, 160),
    p_description: description.slice(0, 5000),
    p_details: details,
    p_urgency: urgency,
    p_contact_preference: contactPreference,
  });

  const conversationId = data?.[0]?.conversation_id;
  if (error || !conversationId) redirect(`/simulation?error=${encodeURIComponent("La demande n’a pas pu être créée. Réessayez.")}`);
  redirect(`/compte/conversations/${conversationId}?created=1`);
}
