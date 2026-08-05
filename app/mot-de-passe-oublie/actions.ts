"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const origin = (await headers()).get("origin") ?? "http://localhost:3000";

  if (email && email.length <= 320) {
    const supabase = await createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/confirm?next=/reinitialiser-mot-de-passe`,
    });
  }

  // Keep this response identical whether the email exists or not.
  redirect(`/connexion?message=${encodeURIComponent("Si cette adresse est associée à un compte, un lien de réinitialisation vient d’être envoyé.")}`);
}
