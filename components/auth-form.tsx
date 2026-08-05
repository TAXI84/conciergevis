import type { ReactNode } from "react";

export function AuthForm({ action, children, submitLabel }: { action: (formData: FormData) => void | Promise<void>; children: ReactNode; submitLabel: string }) {
  return (
    <form action={action} className="mt-8 grid max-w-lg gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {children}
      <button type="submit" className="mt-2 min-h-12 rounded-full bg-teal-700 px-6 font-semibold text-white transition hover:bg-teal-800">{submitLabel}</button>
    </form>
  );
}

export function AuthField({ label, name, type = "text", autoComplete, minLength }: { label: string; name: string; type?: string; autoComplete?: string; minLength?: number }) {
  return <label className="grid gap-2 text-sm font-semibold text-slate-800">{label}<input required name={name} type={type} autoComplete={autoComplete} minLength={minLength} className="min-h-12 rounded-2xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15" /></label>;
}
