import Link from "next/link";
import { AuthField, AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";
import { requestPasswordReset } from "./actions";

export default function ForgotPasswordPage() {
  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Espace client</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Mot de passe oublié ?</h1>
          <p className="mt-5 text-lg text-slate-600">Indiquez votre adresse email. Si un compte existe, nous vous enverrons un lien sécurisé.</p>
          <AuthForm action={requestPasswordReset} submitLabel="Envoyer le lien">
            <AuthField label="Adresse email" name="email" type="email" autoComplete="email" />
          </AuthForm>
          <Link href="/connexion" className="mt-6 inline-flex font-semibold text-teal-700">← Retour à la connexion</Link>
        </div>
      </Container>
    </main>
  );
}
