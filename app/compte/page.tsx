import Link from "next/link";
import { Container } from "@/components/container";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const { supabase, user } = await requireUser();
  const { data: profile } = await supabase.from("profiles").select("full_name, profile_type").eq("id", user.id).single();
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Bonjour {profile?.full_name || user.email}</h1><p className="mt-5 text-lg text-slate-600">Profil : <strong>{profile?.profile_type ?? "en cours de création"}</strong></p><div className="mt-8 flex flex-wrap gap-4"><Link href="/compte/conversations" className="inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">Voir mes conversations</Link><form action="/auth/signout" method="post"><button className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold">Se déconnecter</button></form></div></Container></main>;
}
