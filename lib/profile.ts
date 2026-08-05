import type { CustomerProfileType } from "@/types";

export const customerProfiles: Array<{
  value: CustomerProfileType;
  label: string;
  description: string;
}> = [
  { value: "particulier", label: "Particulier", description: "Pour votre logement et votre quotidien." },
  { value: "entreprise", label: "Entreprise", description: "Pour vos locaux et vos équipes." },
  { value: "syndic", label: "Syndic", description: "Pour vos immeubles et copropriétés." },
  { value: "autre", label: "Autre", description: "Pour un besoin qui sort du cadre." },
];

export function isCustomerProfile(value: string | null): value is CustomerProfileType {
  return customerProfiles.some((profile) => profile.value === value);
}
