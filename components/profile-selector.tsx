"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { customerProfiles, isCustomerProfile } from "@/lib/profile";
import type { CustomerProfileType } from "@/types";

export function ProfileSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("profile");
  const selected = isCustomerProfile(current) ? current : null;

  function selectProfile(profile: CustomerProfileType) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("profile", profile);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  const query = selected ? `?profile=${selected}` : "";

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {customerProfiles.map((profile) => {
          const active = selected === profile.value;
          return (
            <button key={profile.value} type="button" onClick={() => selectProfile(profile.value)} aria-pressed={active} className={`rounded-3xl border p-5 text-left transition ${active ? "border-teal-700 bg-teal-50 shadow-sm ring-2 ring-teal-700/10" : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"}`}>
              <span className="block font-bold text-slate-950">{profile.label}</span>
              <span className="mt-2 block text-sm leading-6 text-slate-600">{profile.description}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link href={`/services${query}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-700 px-7 font-semibold text-white transition hover:bg-teal-800">Découvrir les services</Link>
        <Link href={`/simulation${query}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-7 font-semibold text-slate-900 transition hover:border-teal-700 hover:text-teal-700">Simuler mon besoin</Link>
      </div>
      {selected && <p className="mt-4 text-sm text-teal-800">Profil sélectionné : <strong>{customerProfiles.find((item) => item.value === selected)?.label}</strong>. Il suivra votre parcours dans l’URL.</p>}
    </div>
  );
}
