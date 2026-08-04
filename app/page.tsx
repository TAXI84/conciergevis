import { Suspense } from "react";
import { ContactActions } from "@/components/contact-actions";
import { Container } from "@/components/container";
import { ProfileSelector } from "@/components/profile-selector";

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      <section className="relative border-b border-slate-200 bg-[radial-gradient(circle_at_top_right,_#ccfbf1,_transparent_42%),linear-gradient(#fff,#f8fafc)] py-16 sm:py-24">
        <Container>
          <div className="max-w-4xl"><p className="inline-flex rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-bold text-teal-800">Votre concierge de confiance</p><h1 className="mt-7 text-5xl font-bold tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">Vos besoins trouvent enfin le bon interlocuteur.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">ConciergeVis centralise vos demandes, vous oriente vers les services adaptés et vous permet de suivre chaque échange sans friction.</p><ContactActions className="mt-8" /></div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container><div className="mb-8 max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Un parcours qui vous ressemble</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Vous êtes ?</h2><p className="mt-3 text-slate-600">Choisissez votre profil pour personnaliser la suite de votre parcours.</p></div><Suspense fallback={<p>Chargement des profils…</p>}><ProfileSelector /></Suspense></Container>
      </section>
    </main>
  );
}
