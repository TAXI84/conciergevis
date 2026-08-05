import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

export async function requireStaff() {
  const { supabase, user } = await requireUser("/equipe");
  const { data: membership, error } = await supabase
    .from("staff_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !membership) redirect("/compte");
  return { supabase, user, role: membership.role };
}
