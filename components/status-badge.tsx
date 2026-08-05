import type { ConversationStatus, RequestStatus } from "@/types";

const requestStatuses: Record<RequestStatus, { label: string; className: string }> = {
  draft: { label: "Brouillon", className: "bg-slate-100 text-slate-700" },
  submitted: { label: "Envoyée", className: "bg-sky-50 text-sky-800" },
  in_progress: { label: "En cours", className: "bg-amber-50 text-amber-800" },
  completed: { label: "Terminée", className: "bg-teal-50 text-teal-800" },
  cancelled: { label: "Annulée", className: "bg-rose-50 text-rose-800" },
};

const conversationStatuses: Record<ConversationStatus, { label: string; className: string }> = {
  open: { label: "Ouverte", className: "bg-sky-50 text-sky-800" },
  pending: { label: "En attente", className: "bg-amber-50 text-amber-800" },
  resolved: { label: "Résolue", className: "bg-teal-50 text-teal-800" },
  closed: { label: "Fermée", className: "bg-slate-100 text-slate-700" },
};

function Badge({ label, className }: { label: string; className: string }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${className}`}>{label}</span>;
}

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  return <Badge {...requestStatuses[status]} />;
}

export function ConversationStatusBadge({ status }: { status: ConversationStatus }) {
  return <Badge {...conversationStatuses[status]} />;
}

export function getUrgencyLabel(urgency: string) {
  return ({ low: "Flexible", normal: "Normale", high: "Prioritaire", urgent: "Urgente" } as Record<string, string>)[urgency] ?? urgency;
}
