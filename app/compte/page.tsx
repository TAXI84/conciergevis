import Link from "next/link";
import { Container } from "@/components/container";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const { supabase, user } = await requireUser();
  const [{ data: profile }, { data: membership }] = await Promise.all([
    supabase.from("profiles").select("full_name, profile_type").eq("id", user.id).single(),
    supabase.from("staff_users").select("role").eq("user_id", user.id).maybeSingle(),
  ]);
  return <main className="flex-1 py-16 sm:py-24"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Bonjour {profile?.full_name || user.email}</h1><p className="mt-5 text-lg text-slate-600">Profil : <strong>{profile?.profile_type ?? "en cours de création"}</strong></p><div className="mt-8 grid gap-4 sm:grid-cols-3"><Link href="/compte/profil" className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-md"><p className="text-lg font-bold">Mon profil</p><p className="mt-2 text-sm text-slate-600">Gérer mes coordonnées.</p></Link><Link href="/compte/demandes" className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-md"><p className="text-lg font-bold">Mes demandes</p><p className="mt-2 text-sm text-slate-600">Suivre les besoins transmis.</p></Link><Link href="/compte/conversations" className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-md"><p className="text-lg font-bold">Mes conversations</p><p className="mt-2 text-sm text-slate-600">Échanger avec ConciergeVis.</p></Link></div>{membership ? <Link href="/equipe" className="mt-4 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Ouvrir l’espace équipe</Link> : null}<div className="mt-8 flex flex-wrap gap-4"><Link href="/simulation" className="inline-flex rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">Nouvelle demande</Link><form action="/auth/signout" method="post"><button className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold">Se déconnecter</button></form></div></Container></main>;
}
