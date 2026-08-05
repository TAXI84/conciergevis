export const services = [
  { slug: "assistance-quotidienne", title: "Assistance quotidienne", description: "Un point d’entrée simple pour organiser vos besoins courants." },
  { slug: "gestion-locative", title: "Gestion locative", description: "Des demandes centralisées pour votre logement ou votre parc." },
  { slug: "services-entreprises", title: "Services aux entreprises", description: "Des interventions pensées pour vos locaux et vos équipes." },
] as const;

export function getService(slug: string | null | undefined) {
  return services.find((service) => service.slug === slug);
}
