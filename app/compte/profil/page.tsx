import Link from "next/link";
import { Container } from "@/components/container";
import { SubmitButton } from "@/components/submit-button";
import { requireUser } from "@/lib/auth";
import { customerProfiles } from "@/lib/profile";
import { updateProfile } from "./actions";

export const dynamic = "force-dynamic";

type ProfilePageProps = { searchParams: Promise<{ error?: string; message?: string }> };

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const [{ error, message }, { supabase, user }] = await Promise.all([searchParams, requireUser("/compte/profil")]);
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, company_name, phone, profile_type")
    .eq("id", user.id)
    .single();

  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <Link href="/compte" className="text-sm font-semibold text-teal-700">← Mon compte</Link>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Mon compte</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Mon profil</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">Ces informations nous aident à vous répondre avec le bon contexte.</p>
        {error ? <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p> : null}
        {message ? <p className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">{message}</p> : null}
        <form action={updateProfile} className="mt-8 grid max-w-2xl gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
          <label className="grid gap-2 text-sm font-semibold text-slate-800 sm:col-span-2">Adresse email<input disabled value={user.email ?? ""} className="min-h-12 cursor-not-allowed rounded-2xl border border-slate-200 bg-slate-50 px-4 font-normal text-slate-500" /></label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800">Nom complet<input name="fullName" defaultValue={profile?.full_name ?? ""} maxLength={120} className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15" /></label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800">Téléphone<input name="phone" type="tel" defaultValue={profile?.phone ?? ""} maxLength={40} autoComplete="tel" className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15" /></label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800">Vous êtes ?<select name="profileType" defaultValue={profile?.profile_type ?? "autre"} className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15">{customerProfiles.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800">Organisation <span className="font-normal text-slate-500">(facultatif)</span><input name="companyName" defaultValue={profile?.company_name ?? ""} maxLength={160} autoComplete="organization" className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15" /></label>
          <div className="sm:col-span-2"><SubmitButton idleLabel="Enregistrer le profil" pendingLabel="Enregistrement…" /></div>
        </form>
      </Container>
    </main>
  );
}
