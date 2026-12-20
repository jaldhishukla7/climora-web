export const SITE_URL = "https://climoraengimech.com"

export type AirflowUnit = "CFM" | "m³/h"

export const company = {
  legalName: "Climora Engimech LLC",
  brandName: "CLIMORA",
  copyright: "© 2026 Climora Engimech LLC. All rights reserved.",
  logoPath: "/images/climora-logo.png",
  locale: "en-US",
  ogLocale: "en_US",
  officeLabel: "United States",
  officeName: "Climora Engimech LLC",
  cityLabel: "Wayne, NJ",
  addressLines: [
    "155 Willowbrook Blvd, Ste 110 #8935",
    "Wayne, NJ 07470",
    "United States",
  ],
  postalAddress: {
    streetAddress: "155 Willowbrook Blvd, Ste 110 #8935",
    addressLocality: "Wayne",
    addressRegion: "NJ",
    postalCode: "07470",
    addressCountry: "US",
  },
  phoneDisplay: "+1 224 806 7241",
  phoneHref: "tel:+12248067241",
  salesEmail: "sales@climoraengimech.com",
  salesEmailHref: "mailto:sales@climoraengimech.com",
  whatsappEnabled: true,
  whatsappNumber: "12248067241",
  mapQuery: "155 Willowbrook Blvd, Wayne, NJ 07470",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=155%20Willowbrook%20Blvd%2C%20Wayne%2C%20NJ%2007470&t=&z=14&ie=UTF8&iwloc=&output=embed",
  primaryAirflowUnit: "CFM" as AirflowUnit,
  defaultDialCode: "+1",
  defaultCountry: "United States",
  servingText: "Serving commercial and industrial projects across the United States.",
  heroTagline: "Headquartered in Wayne, New Jersey · Serving projects across the United States.",
  aboutOfficeLine: "Office: Wayne, NJ (US)",
  footerAbout:
    "Climora Engimech LLC is a commercial HVAC and kitchen equipment company headquartered in Wayne, New Jersey, serving projects across the United States. We supply air handling, fresh-air, ventilation, exhaust, air washer, and process-air equipment, and the Climora ProKitchen commercial kitchen equipment lineup, for commercial and industrial projects. Every product is quoted on request and specified to the project it serves.",
  metaDescription:
    "Commercial HVAC, air handling, cleanroom, ventilation, and Climora ProKitchen commercial kitchen equipment from Climora Engimech LLC, Wayne, NJ — serving projects across the United States. Quoted on request.",
} as const

export interface NavItem {
  href: string
  label: string
  badge?: string
}

export const navLinks: NavItem[] = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#products", label: "Products" },
  { href: "/products/climora-prokitchen", label: "ProKitchen", badge: "New" },
  { href: "/products/clinox", label: "ClinoX", badge: "New" },
  { href: "/#industries", label: "Industries" },
  { href: "/#sustainability", label: "Sustainability" },
]

export const footerProductLinks = [
  { href: "/products/air-handling-units", label: "Air Handling Units" },
  { href: "/products/fresh-air-units", label: "Fresh Air Units" },
  { href: "/products/exhaust-units", label: "Exhaust Units" },
  { href: "/products/air-washer-units", label: "Air Washer Units" },
  { href: "/products/clean-room-systems", label: "Clean Room Systems" },
  {
    href: "/products/biogas-dehumidifier-refrigerated-type",
    label: "Biogas Dehumidifier (Refrigerated)",
  },
  { href: "/products/biogas-dryer-heatless-type", label: "Biogas Dryer (Heatless)" },
  {
    href: "/products/biogas-dryer-externally-heated-type",
    label: "Biogas Dryer (Externally Heated)",
  },
  { href: "/products/climora-prokitchen", label: "Climora ProKitchen" },
  { href: "/products/clinox", label: "Climora ClinoX" },
]

export const contactTopics = [
  "Air handling / fresh-air units",
  "Ventilation & exhaust units",
  "Air washer / evaporative cooling",
  "Dehumidifiers, clean rooms & scrubbers",
  "Biogas dehumidifiers & dryers",
  "Commercial kitchen - Climora ProKitchen",
  "Metal urban furniture - Climora ClinoX",
  "Other / not sure yet",
] as const

export type ContactTopic = (typeof contactTopics)[number]

export const phoneCountryCodes = [
  { code: "+1", label: "US / Canada (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+49", label: "Germany (+49)" },
] as const

export function buildAbsoluteUrl(path = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`
  return cleanPath === "/" ? SITE_URL : `${SITE_URL}${cleanPath}`
}
