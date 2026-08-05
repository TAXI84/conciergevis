import type { ReactNode } from "react";
import { Container } from "@/components/container";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">{eyebrow}</p><h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{title}</h1><div className="mt-6 text-lg leading-8 text-slate-600">{children}</div></div>
      </Container>
    </main>
  );
}
