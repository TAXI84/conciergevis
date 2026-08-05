export type CustomerProfileType =
  | "particulier"
  | "entreprise"
  | "syndic"
  | "autre";

export type RequestStatus =
  | "draft"
  | "submitted"
  | "in_progress"
  | "completed"
  | "cancelled";

export type ConversationStatus = "open" | "pending" | "resolved" | "closed";
