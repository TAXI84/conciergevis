import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) redirect("/connexion?message=Connectez-vous%20pour%20accéder%20à%20votre%20compte.");
  return { supabase, user: data.user };
}
