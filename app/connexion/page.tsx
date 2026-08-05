import Link from "next/link";
import { AuthField, AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";
import { getSafeNext } from "@/lib/navigation";
import { login } from "./actions";

export default async function ConnexionPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; next?: string }> }) {
  const { error, message, next } = await searchParams;
  const safeNext = getSafeNext(next);

  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Espace client</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Connexion</h1>
          <p className="mt-5 text-lg text-slate-600">Accédez à vos demandes et conversations.</p>
          {error && <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}
          {message && <p className="mt-6 rounded-2xl bg-teal-50 p-4 text-sm font-medium text-teal-900">{message}</p>}
          <AuthForm action={login} submitLabel="Se connecter">
            <input type="hidden" name="next" value={safeNext} />
            <AuthField label="Adresse email" name="email" type="email" autoComplete="email" />
            <AuthField label="Mot de passe" name="password" type="password" autoComplete="current-password" minLength={8} />
          </AuthForm>
          <Link href="/mot-de-passe-oublie" className="mt-5 inline-flex text-sm font-semibold text-teal-700">Mot de passe oublié ?</Link>
          <Link href={`/inscription?next=${encodeURIComponent(safeNext)}`} className="mt-6 inline-flex font-semibold text-teal-700">Créer un compte →</Link>
        </div>
      </Container>
    </main>
  );
}
