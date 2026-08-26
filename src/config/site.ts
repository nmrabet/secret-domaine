/**
 * Centralised site configuration.
 * Everything that the owner still has to provide lives here as `null`.
 * UI blocks that depend on a `null` value must hide themselves.
 */

export const isDemoMode = true;

export const siteConfig = {
  brand: {
    name: "Secret Domaine",
    altName: "Le Domaine Secret",
  },
  /** Deliberately vague — the exact address stays confidential. */
  area: {
    fr: "Secteur de Laghet, Alpes-Maritimes",
    en: "Laghet area, French Riviera",
  },
  /** Approximate map centre (Laghet sanctuary area) — never the real address. */
  approximateCoordinates: { lat: 43.7715, lng: 7.3705 },
  timezone: "Europe/Paris" as const,
  currency: "EUR" as const,
  defaultLocale: "fr" as const,
  locales: ["fr", "en"] as const,

  /** Contact channels — buttons hide automatically while these stay null. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null,
    postalAddress: null as string | null,
    openingHours: null as string | null,
  },

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    pinterest: null as string | null,
  },

  /** Legal identity placeholders — never invent these values. */
  legal: {
    operatorName: null as string | null,
    legalForm: null as string | null,
    registrationNumber: null as string | null,
    publisher: null as string | null,
    hostingProvider: null as string | null,
    address: null as string | null,
  },

  /** Commercial terms still to be confirmed. */
  terms: {
    nightlyRateFrom: null as number | null,
    cleaningFee: null as number | null,
    touristTaxPerPersonPerNight: null as number | null,
    securityDeposit: null as number | null,
    minimumStay: null as number | null,
    depositRate: null as number | null,
    balanceDueDays: null as number | null,
    cancellationPolicy: null as string | null,
    refundPolicy: null as string | null,
    houseRules: null as string | null,
  },

  /** Testimonials are hidden until real reviews are provided. */
  features: {
    showTestimonials: false,
  },

  seo: {
    fr: {
      title: "Secret Domaine — Villa de prestige avec piscine près de Nice et Monaco",
      description:
        "Découvrez Secret Domaine, une villa privée avec piscine, terrasse de 160 m², dépendances et conciergerie sur mesure, à proximité de Nice et Monaco.",
    },
    en: {
      title: "Secret Domaine — Luxury Villa with Private Pool near Nice and Monaco",
      description:
        "Discover Secret Domaine, a private luxury villa with a pool, 160 sqm terrace, independent guest quarters and bespoke concierge services near Nice and Monaco.",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const publicNavigation = [
  { key: "home", to: "/" },
  { key: "estate", to: "/le-domaine" },
  { key: "accommodations", to: "/hebergements" },
  { key: "experiences", to: "/experiences" },
  { key: "gallery", to: "/galerie" },
  { key: "location", to: "/localisation" },
  { key: "contact", to: "/contact" },
] as const;

export const legalNavigation = [
  { key: "legalNotice", to: "/mentions-legales" },
  { key: "privacy", to: "/politique-de-confidentialite" },
  { key: "terms", to: "/conditions-generales" },
] as const;

export const adminNavigation = [
  { key: "dashboard", to: "/admin" },
  { key: "calendar", to: "/admin/calendrier" },
  { key: "bookings", to: "/admin/reservations" },
  { key: "rates", to: "/admin/tarifs" },
  { key: "services", to: "/admin/services" },
  { key: "channels", to: "/admin/canaux" },
  { key: "payments", to: "/admin/paiements" },
  { key: "settings", to: "/admin/parametres" },
] as const;
