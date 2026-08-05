"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSafeNext } from "@/lib/navigation";
import { isCustomerProfile } from "@/lib/profile";
import { createClient } from "@/lib/supabase/server";

export async function signup(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("fullName") ?? "").trim();
  const requestedProfile = String(formData.get("profileType") ?? "");
  const profileType = isCustomerProfile(requestedProfile) ? requestedProfile : "autre";
  const next = getSafeNext(String(formData.get("next") ?? ""));

  if (password.length < 8) redirect(`/inscription?error=${encodeURIComponent("Le mot de passe doit contenir au moins 8 caractères.")}&next=${encodeURIComponent(next)}`);

  const origin = (await headers()).get("origin") ?? "http://localhost:3000";
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/confirm?next=${encodeURIComponent(next)}`,
      data: { full_name: fullName, profile_type: profileType },
    },
  });

  if (error) redirect(`/inscription?error=${encodeURIComponent("Impossible de créer le compte. Vérifiez vos informations.")}&next=${encodeURIComponent(next)}`);
  redirect(`/connexion?message=${encodeURIComponent("Compte créé. Consultez votre email pour confirmer votre inscription.")}&next=${encodeURIComponent(next)}`);
}
