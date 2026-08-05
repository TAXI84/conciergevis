import Link from "next/link";
import { Container } from "@/components/container";
import { createClient } from "@/lib/supabase/server";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/simulation", label: "Simulation" },
  { href: "/contact", label: "Contact" },
  { href: "/compte", label: "Mon compte" },
];

export async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container className="flex min-h-18 items-center justify-between gap-6 py-3">
        <Link href="/" className="flex items-center gap-3 font-bold tracking-tight text-slate-950">
          <span className="grid size-10 place-items-center rounded-2xl bg-teal-700 text-sm text-white shadow-sm">CV</span>
          <span className="text-lg">ConciergeVis</span>
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-teal-700">
              {item.label}
            </Link>
          ))}
        </nav>
        {user ? (
          <form action="/auth/signout" method="post">
            <button className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-teal-700 hover:text-teal-700">
              Se déconnecter
            </button>
          </form>
        ) : (
          <Link href="/connexion" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-teal-700 hover:text-teal-700">
            Connexion
          </Link>
        )}
      </Container>
      <nav aria-label="Navigation mobile" className="overflow-x-auto border-t border-slate-100 px-5 py-3 md:hidden">
        <div className="flex min-w-max gap-5">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600">{item.label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
