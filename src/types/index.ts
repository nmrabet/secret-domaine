/**
 * Shared domain types for Secret Domaine.
 * These types are the contract between the (currently mocked) service layer
 * and the UI. When a real database / channel manager is connected later,
 * only `src/services/*` needs to change — components stay untouched.
 */

export type Locale = "fr" | "en";

/** A value that is intentionally unknown until the owner provides it. */
export type Pending<T> = T | null;

export interface LocalizedText {
  fr: string;
  en: string;
}

/* ------------------------------------------------------------------ */
/* Property                                                            */
/* ------------------------------------------------------------------ */

export type AmenityIcon =
  | "pool"
  | "kitchen"
  | "terrace"
  | "land"
  | "living"
  | "garage"
  | "laundry"
  | "parking"
  | "sun";

export interface Amenity {
  id: string;
  icon: AmenityIcon;
  label: LocalizedText;
}

export interface Property {
  id: string;
  name: string;
  altName: LocalizedText;
  area: LocalizedText;
  livingSurfaceSqm: number;
  landSurfaceSqm: number;
  terraceSurfaceSqm: number;
  parkingSpaces: number;
  amenities: Amenity[];
  /** Filled in only once confirmed by the owner. Never invent these. */
  maxGuests: Pending<number>;
  bedsCount: Pending<number>;
  bathroomsCount: Pending<number>;
  checkInTime: Pending<string>;
  checkOutTime: Pending<string>;
  exactAddress: Pending<string>;
  timezone: "Europe/Paris";
}

export interface AccommodationFeature {
  label: LocalizedText;
}

export interface Accommodation {
  id: "main-house" | "studio" | "guest-room";
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  features: AccommodationFeature[];
  coverImage: string;
  gallery: string[];
}

export type GalleryCategory =
  | "exteriors"
  | "pool"
  | "main-house"
  | "studio"
  | "guest-room"
  | "lifestyle";

export interface GalleryImage {
  id: string;
  src: string;
  alt: LocalizedText;
  category: GalleryCategory;
  /** Masonry span hint. */
  tall?: boolean;
}

/* ------------------------------------------------------------------ */
/* Availability & rates                                                */
/* ------------------------------------------------------------------ */

export type AvailabilityStatus =
  | "available"
  | "booked"
  | "held"
  | "blocked"
  | "checkout-only";

export interface Availability {
  /** ISO date, Europe/Paris day. */
  date: string;
  status: AvailabilityStatus;
  minimumStay: number;
  /** Internal only — never rendered on the public calendar. */
  channel?: ExternalChannelId;
}

export interface NightlyRate {
  date: string;
  amount: number;
  currency: "EUR";
}

export interface SeasonalRate {
  id: string;
  label: LocalizedText;
  start: string;
  end: string;
  nightlyAmount: Pending<number>;
  minimumStay: Pending<number>;
}

/* ------------------------------------------------------------------ */
/* Booking                                                             */
/* ------------------------------------------------------------------ */

export type BookingStatus =
  | "draft"
  | "pending-payment"
  | "confirmed"
  | "cancelled"
  | "completed";

export interface BookingGuest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phoneCountryCode: string;
  country: string;
  adults: number;
  children: number;
  message?: string;
  acceptedTerms: boolean;
  acceptedCancellationPolicy: boolean;
  acceptedPrivacyPolicy: boolean;
}

export interface AdditionalService {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  image?: string;
  /** Demo price. Real pricing is quoted separately by the concierge. */
  demoPrice: Pending<number>;
  unit: "per-stay" | "per-day" | "on-request";
}

export interface PriceLine {
  id: string;
  label: LocalizedText;
  amount: number;
  kind: "charge" | "discount" | "deposit" | "tax" | "info";
}

export interface PriceQuote {
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  currency: "EUR";
  averageNightlyRate: number;
  lines: PriceLine[];
  amountDueNow: number;
  balanceDue: number;
  total: number;
  isDemo: true;
}

export interface BookingHold {
  id: string;
  checkIn: string;
  checkOut: string;
  expiresAt: string;
}

export interface Booking {
  id: string;
  reference: string;
  status: BookingStatus;
  accommodationId: Accommodation["id"] | "whole-estate";
  checkIn: string;
  checkOut: string;
  nights: number;
  guest: BookingGuest;
  services: string[];
  quote: PriceQuote;
  source: ExternalChannelId;
  createdAt: string;
  internalNotes?: string;
}

/* ------------------------------------------------------------------ */
/* Payment                                                             */
/* ------------------------------------------------------------------ */

export type PaymentProvider = "stripe" | "paypal";

export type PaymentStatus =
  | "idle"
  | "processing"
  | "succeeded"
  | "declined"
  | "cancelled"
  | "expired"
  | "refunded"
  | "pending";

export interface Payment {
  id: string;
  bookingReference: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  amount: number;
  currency: "EUR";
  createdAt: string;
  isDemo: true;
}

export interface PaymentSession {
  id: string;
  provider: PaymentProvider;
  amount: number;
  status: PaymentStatus;
  /** Where the real provider redirect URL will live later. */
  redirectUrl: Pending<string>;
}

/* ------------------------------------------------------------------ */
/* Channels & sync                                                     */
/* ------------------------------------------------------------------ */

export type ExternalChannelId =
  | "direct"
  | "airbnb"
  | "booking"
  | "vrbo"
  | "channel-manager";

export type SynchronizationStatus =
  | "not-configured"
  | "configuring"
  | "connected"
  | "error";

export interface ExternalChannel {
  id: ExternalChannelId;
  name: string;
  status: SynchronizationStatus;
  lastSyncAt: Pending<string>;
  errorMessage?: string;
  /** Colour token name used in the back-office calendar only. */
  colorToken: string;
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredLanguage: Locale;
  gdprConsent: boolean;
}
