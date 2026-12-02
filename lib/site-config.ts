export const SITE_URL = "https://climora-web.netlify.app"

export type RegionKey = "us" | "india"
export type AirflowUnit = "CFM" | "m³/h"

export interface RegionConfig {
  id: RegionKey
  enabled?: boolean
  label: string
  flag: string
  officeName: string
  cityLabel: string
  addressLines: string[]
  phoneDisplay: string
  phoneHref: string
  whatsappEnabled: boolean
  whatsappNumber: string
  mapQuery: string
  mapEmbedUrl: string
  primaryAirflowUnit: AirflowUnit
  defaultDialCode: string
  defaultCountry: "United States" | "India" | "Other"
}

export const company = {
  legalName: "Climora Engimech LLC",
  brandName: "CLIMORA",
  copyright: "© 2026 Climora Engimech LLC. All rights reserved.",
  logoPath: "/images/climora-logo.png",
  footerAboutDual:
    "Climora Engimech LLC is a commercial HVAC and kitchen equipment company headquartered in Wayne, New Jersey, serving projects in the United States and India. We supply air handling, fresh-air, ventilation, exhaust, air washer, and process-air equipment, and the Climora ProKitchen commercial kitchen equipment lineup, for commercial and industrial projects. Every product is quoted on request and specified to the project it serves.",
  footerAboutUsOnly:
    "Climora Engimech LLC is a commercial HVAC and kitchen equipment company headquartered in Wayne, New Jersey, serving projects in the United States. We supply air handling, fresh-air, ventilation, exhaust, air washer, and process-air equipment, and the Climora ProKitchen commercial kitchen equipment lineup, for commercial and industrial projects. Every product is quoted on request and specified to the project it serves.",
  regions: {
    us: {
      id: "us",
      enabled: true,
      label: "United States",
      flag: "🇺🇸",
      officeName: "Climora Engimech LLC",
      cityLabel: "Wayne, NJ",
      addressLines: [
        "155 Willowbrook Blvd, Ste 110 #8935",
        "Wayne, NJ 07470",
        "United States",
      ],
      phoneDisplay: "+1 224 806 7241",
      phoneHref: "tel:+12248067241",
      whatsappEnabled: true,
      whatsappNumber: "12248067241",
      mapQuery: "155 Willowbrook Blvd, Wayne, NJ 07470",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=155%20Willowbrook%20Blvd%2C%20Wayne%2C%20NJ%2007470&t=&z=14&ie=UTF8&iwloc=&output=embed",
      primaryAirflowUnit: "CFM",
      defaultDialCode: "+1",
      defaultCountry: "United States",
    } satisfies RegionConfig,
    india: {
      enabled: true, // set false to hide the India office entirely
      id: "india",
      label: "India",
      flag: "🇮🇳",
      officeName: "Climora Engimech — India",
      cityLabel: "Ahmedabad, India",
      addressLines: [
        "13, Maruti Estate, Rd Number 52, GIDC Odhav",
        "Ahmedabad, Gujarat 382415",
        "India",
      ],
      phoneDisplay: "+91 81418 48212",
      phoneHref: "tel:+918141848212",
      whatsappEnabled: true,
      whatsappNumber: "918141848212",
      mapQuery: "13 Maruti Estate, GIDC Odhav, Ahmedabad 382415",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=13%20Maruti%20Estate%2C%20GIDC%20Odhav%2C%20Ahmedabad%20382415&t=&z=14&ie=UTF8&iwloc=&output=embed",
      primaryAirflowUnit: "m³/h",
      defaultDialCode: "+91",
      defaultCountry: "India",
    } satisfies RegionConfig,
  },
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
  { href: "/#industries", label: "Industries" },
  { href: "/#sustainability", label: "Sustainability" },
]

export const footerProductLinks = [
  { href: "/products/air-handling-units", label: "Air Handling Units" },
  { href: "/products/fresh-air-units", label: "Fresh Air Units" },
  { href: "/products/exhaust-units", label: "Exhaust Units" },
  { href: "/products/air-washer-units", label: "Air Washer Units" },
  { href: "/products/clean-room-systems", label: "Clean Room Systems" },
  { href: "/products/climora-prokitchen", label: "Climora ProKitchen" },
]

export const contactTopics = [
  "Air handling / fresh-air units",
  "Ventilation & exhaust units",
  "Air washer / evaporative cooling",
  "Dehumidifiers, clean rooms & scrubbers",
  "Commercial kitchen - Climora ProKitchen",
  "Other / not sure yet",
] as const

export type ContactTopic = (typeof contactTopics)[number]

export const phoneCountryCodes = [
  { code: "+1", label: "US / Canada (+1)" },
  { code: "+91", label: "India (+91)" },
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
