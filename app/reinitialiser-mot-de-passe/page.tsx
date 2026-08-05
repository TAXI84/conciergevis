import { AuthField, AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";
import { requireUser } from "@/lib/auth";
import { resetPassword } from "./actions";

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [{ error }, { user }] = await Promise.all([searchParams, requireUser("/reinitialiser-mot-de-passe")]);

  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Espace client</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Choisissez un nouveau mot de passe</h1>
          <p className="mt-5 text-lg text-slate-600">Compte concerné : {user.email}</p>
          {error ? <p role="alert" className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p> : null}
          <AuthForm action={resetPassword} submitLabel="Mettre à jour mon mot de passe">
            <AuthField label="Nouveau mot de passe (12 caractères minimum)" name="password" type="password" autoComplete="new-password" minLength={12} />
            <AuthField label="Confirmer le nouveau mot de passe" name="confirmation" type="password" autoComplete="new-password" minLength={12} />
          </AuthForm>
        </div>
      </Container>
    </main>
  );
}
