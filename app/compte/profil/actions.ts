"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { isCustomerProfile } from "@/lib/profile";

function optionalText(formData: FormData, name: string, maxLength: number) {
  const value = String(formData.get(name) ?? "").trim().slice(0, maxLength);
  return value || null;
}

export async function updateProfile(formData: FormData) {
  const fullName = optionalText(formData, "fullName", 120);
  const companyName = optionalText(formData, "companyName", 160);
  const phone = optionalText(formData, "phone", 40);
  const profileValue = String(formData.get("profileType") ?? "");

  if (!isCustomerProfile(profileValue)) {
    redirect(`/compte/profil?error=${encodeURIComponent("Le profil sélectionné est invalide.")}`);
  }

  const { supabase, user } = await requireUser();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: fullName, company_name: companyName, phone, profile_type: profileValue })
    .eq("id", user.id);

  if (error) {
    redirect(`/compte/profil?error=${encodeURIComponent("Les informations n’ont pas pu être enregistrées.")}`);
  }

  redirect(`/compte/profil?message=${encodeURIComponent("Profil mis à jour.")}`);
}
