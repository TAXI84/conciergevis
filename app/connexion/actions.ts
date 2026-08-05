"use server";

import { redirect } from "next/navigation";
import { getSafeNext } from "@/lib/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = getSafeNext(String(formData.get("next") ?? ""));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirect(`/connexion?error=${encodeURIComponent("Email ou mot de passe incorrect.")}&next=${encodeURIComponent(next)}`);
  redirect(next);
}
