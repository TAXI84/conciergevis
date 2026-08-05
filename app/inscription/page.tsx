import Link from "next/link";
import { AuthField, AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";
import { getSafeNext } from "@/lib/navigation";
import { customerProfiles, isCustomerProfile } from "@/lib/profile";
import { signup } from "./actions";

export default async function InscriptionPage({ searchParams }: { searchParams: Promise<{ error?: string; profile?: string; next?: string }> }) {
  const { error, profile, next } = await searchParams;
  const selectedProfile = isCustomerProfile(profile ?? null) ? profile : "particulier";
  const safeNext = getSafeNext(next);

  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Espace client</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Créer votre compte</h1>
          <p className="mt-5 text-lg text-slate-600">Un espace sécurisé pour centraliser vos demandes.</p>
          {error && <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}
          <AuthForm action={signup} submitLabel="Créer mon compte">
            <input type="hidden" name="next" value={safeNext} />
            <AuthField label="Nom complet" name="fullName" autoComplete="name" />
            <AuthField label="Adresse email" name="email" type="email" autoComplete="email" />
            <AuthField label="Mot de passe (8 caractères minimum)" name="password" type="password" autoComplete="new-password" minLength={8} />
            <label className="grid gap-2 text-sm font-semibold text-slate-800">Votre profil<select name="profileType" defaultValue={selectedProfile} className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal">{customerProfiles.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          </AuthForm>
          <Link href={`/connexion?next=${encodeURIComponent(safeNext)}`} className="mt-6 inline-flex font-semibold text-teal-700">Déjà inscrit ? Se connecter →</Link>
        </div>
      </Container>
    </main>
  );
}
