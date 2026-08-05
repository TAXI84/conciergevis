import { redirect } from "next/navigation";
import { getSafeNext } from "@/lib/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser(next?: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    const target = getSafeNext(next, "/compte");
    redirect(`/connexion?message=${encodeURIComponent("Connectez-vous pour accéder à votre compte.")}&next=${encodeURIComponent(target)}`);
  }

  return { supabase, user: data.user };
}
