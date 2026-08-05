"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

export async function resetPassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");
  if (password.length < 12 || password !== confirmation) {
    redirect(`/reinitialiser-mot-de-passe?error=${encodeURIComponent("Le mot de passe doit comporter au moins 12 caractères et correspondre à sa confirmation.")}`);
  }

  const { supabase } = await requireUser("/reinitialiser-mot-de-passe");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(`/reinitialiser-mot-de-passe?error=${encodeURIComponent("Le mot de passe n’a pas pu être mis à jour. Demandez un nouveau lien.")}`);

  await supabase.auth.signOut();
  redirect(`/connexion?message=${encodeURIComponent("Mot de passe mis à jour. Connectez-vous avec votre nouveau mot de passe.")}`);
}
