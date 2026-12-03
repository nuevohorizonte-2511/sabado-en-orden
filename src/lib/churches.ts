export const DEFAULT_CHURCH = "nuevo-horizonte"

export const CHURCHES = [
  { slug: "nuevo-horizonte", name: "Nuevo Horizonte" },
  { slug: "tulipanes", name: "Los Tulipanes" },
  { slug: "san-antonio", name: "San Antonio" },
  { slug: "aguilas", name: "Las Águilas" },
] as const

export type ChurchSlug = (typeof CHURCHES)[number]["slug"]

export function getChurch(slug: string) {
  return CHURCHES.find((church) => church.slug === slug)
}

export function isValidChurchSlug(slug: string): slug is ChurchSlug {
  return CHURCHES.some((church) => church.slug === slug)
}
