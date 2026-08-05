"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ idleLabel, pendingLabel = "Envoi en cours…" }: { idleLabel: string; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-teal-700 px-7 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-wait disabled:opacity-60">{pending ? pendingLabel : idleLabel}</button>;
}
