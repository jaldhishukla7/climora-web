export const SITE_URL = "https://climora-web.netlify.app"

export type RegionKey = "us" | "india"
export type AirflowUnit = "CFM" | "m³/h"

/** URL segment for each region: climora.com/us/... and climora.com/in/... */
export type RegionSlug = "us" | "in"

export interface PostalAddress {
  streetAddress: string
  addressLocality: string
  addressRegion: string
  postalCode: string
  addressCountry: string
}

export interface RegionConfig {
  id: RegionKey
  slug: RegionSlug
  label: string
  flag: string
  /** BCP-47 locale for hreflang, e.g. "en-US" */
  hreflang: string
  /** Open Graph locale, e.g. "en_US" */
  ogLocale: string
  officeName: string
  cityLabel: string
  addressLines: string[]
  postalAddress: PostalAddress
  phoneDisplay: string
  phoneHref: string
  phones: { display: string; href: string }[]
  whatsappEnabled: boolean
  whatsappNumber: string
  mapQuery: string
  mapEmbedUrl: string
  primaryAirflowUnit: AirflowUnit
  defaultDialCode: string
  defaultCountry: "United States" | "India" | "Other"
  /** Region-specific copy */
  servingText: string
  heroTagline: string
  aboutOfficeLine: string
  footerAbout: string
  metaDescription: string
}

export const company = {
  legalName: "Climora Engimech LLC",
  brandName: "CLIMORA",
  copyright: "© 2026 Climora Engimech LLC. All rights reserved.",
  logoPath: "/images/climora-logo.png",
  regions: {
    us: {
      id: "us",
      slug: "us",
      label: "United States",
      flag: "🇺🇸",
      hreflang: "en-US",
      ogLocale: "en_US",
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
      phones: [{ display: "+1 224 806 7241", href: "tel:+12248067241" }],
      whatsappEnabled: true,
      whatsappNumber: "12248067241",
      mapQuery: "155 Willowbrook Blvd, Wayne, NJ 07470",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=155%20Willowbrook%20Blvd%2C%20Wayne%2C%20NJ%2007470&t=&z=14&ie=UTF8&iwloc=&output=embed",
      primaryAirflowUnit: "CFM",
      defaultDialCode: "+1",
      defaultCountry: "United States",
      servingText: "Serving commercial and industrial projects across the United States.",
      heroTagline: "Headquartered in Wayne, New Jersey · Serving projects across the United States.",
      aboutOfficeLine: "Office: Wayne, NJ (US)",
      footerAbout:
        "Climora Engimech LLC is a commercial HVAC and kitchen equipment company headquartered in Wayne, New Jersey, serving projects across the United States. We supply air handling, fresh-air, ventilation, exhaust, air washer, and process-air equipment, and the Climora ProKitchen commercial kitchen equipment lineup, for commercial and industrial projects. Every product is quoted on request and specified to the project it serves.",
      metaDescription:
        "Commercial HVAC, air handling, cleanroom, ventilation, and Climora ProKitchen commercial kitchen equipment from Climora Engimech LLC, Wayne, NJ — serving projects across the United States. Quoted on request.",
    } satisfies RegionConfig,
    india: {
      id: "india",
      slug: "in",
      label: "India",
      flag: "🇮🇳",
      hreflang: "en-IN",
      ogLocale: "en_IN",
      officeName: "Climora Engimech — India",
      cityLabel: "Ahmedabad, India",
      addressLines: [
        "13, Maruti Estate, Rd Number 52, GIDC Odhav",
        "Ahmedabad, Gujarat 382415",
        "India",
      ],
      postalAddress: {
        streetAddress: "13, Maruti Estate, Rd Number 52, GIDC Odhav",
        addressLocality: "Ahmedabad",
        addressRegion: "GJ",
        postalCode: "382415",
        addressCountry: "IN",
      },
      phoneDisplay: "+91 81418 48212",
      phoneHref: "tel:+918141848212",
      phones: [
        { display: "+91 81418 48212", href: "tel:+918141848212" },
        { display: "+91 98983 53202", href: "tel:+919898353202" },
      ],
      whatsappEnabled: true,
      whatsappNumber: "918141848212",
      mapQuery: "13 Maruti Estate, GIDC Odhav, Ahmedabad 382415",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=13%20Maruti%20Estate%2C%20GIDC%20Odhav%2C%20Ahmedabad%20382415&t=&z=14&ie=UTF8&iwloc=&output=embed",
      primaryAirflowUnit: "m³/h",
      defaultDialCode: "+91",
      defaultCountry: "India",
      servingText: "Serving commercial and industrial projects across India.",
      heroTagline: "Office in Ahmedabad, Gujarat · Serving projects across India.",
      aboutOfficeLine: "Office: Ahmedabad, Gujarat (India)",
      footerAbout:
        "Climora Engimech is a commercial HVAC and kitchen equipment company with its India office in Ahmedabad, Gujarat, serving projects across India. We supply air handling, fresh-air, ventilation, exhaust, air washer, and process-air equipment, and the Climora ProKitchen commercial kitchen equipment lineup, for commercial and industrial projects. Every product is quoted on request and specified to the project it serves.",
      metaDescription:
        "Commercial HVAC, air handling, cleanroom, ventilation, and Climora ProKitchen commercial kitchen equipment from Climora Engimech, Ahmedabad — serving projects across India. Quoted on request.",
    } satisfies RegionConfig,
  },
} as const

/* ------------------------------------------------------------------ */
/* Region helpers                                                      */
/* ------------------------------------------------------------------ */

export const DEFAULT_REGION: RegionKey = "us"

export const allRegions: RegionConfig[] = [company.regions.us, company.regions.india]

export const REGION_SLUGS: RegionSlug[] = allRegions.map((r) => r.slug)

export function isRegionSlug(value: string): value is RegionSlug {
  return (REGION_SLUGS as string[]).includes(value)
}

export function getRegionBySlug(slug: string): RegionConfig | undefined {
  return allRegions.find((r) => r.slug === slug)
}

export function getRegion(key: RegionKey): RegionConfig {
  return company.regions[key]
}

/**
 * Prefix a site path with the region segment.
 * withRegion("/contact", "in")   -> "/in/contact"
 * withRegion("/#products", "us") -> "/us#products"
 * withRegion("#products", "us")  -> "#products" (same-page anchor, untouched)
 */
export function withRegion(path: string, slug: RegionSlug): string {
  if (!path.startsWith("/")) return path
  if (path === "/") return `/${slug}`
  if (path.startsWith("/#")) return `/${slug}${path.slice(1)}`
  return `/${slug}${path}`
}

/**
 * Remove the region segment from a pathname.
 * stripRegion("/in/products/dehumidifiers") -> "/products/dehumidifiers"
 */
export function stripRegion(pathname: string): string {
  const match = pathname.match(/^\/(us|in)(?=\/|$)/)
  if (!match) return pathname
  const rest = pathname.slice(match[0].length)
  return rest === "" ? "/" : rest
}

/* ------------------------------------------------------------------ */
/* Navigation (region-neutral paths; prefix with withRegion())         */
/* ------------------------------------------------------------------ */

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

/**
 * Canonical + hreflang alternates for a region-neutral path.
 * regionAlternates("/contact", "in") ->
 *   canonical: https://.../in/contact
 *   languages: { en-US: .../us/contact, en-IN: .../in/contact, x-default: .../us/contact }
 */
export function regionAlternates(path: string, slug: RegionSlug) {
  const languages: Record<string, string> = {}
  for (const r of allRegions) {
    languages[r.hreflang] = buildAbsoluteUrl(withRegion(path, r.slug))
  }
  languages["x-default"] = buildAbsoluteUrl(withRegion(path, getRegion(DEFAULT_REGION).slug))
  return {
    canonical: buildAbsoluteUrl(withRegion(path, slug)),
    languages,
  }
}
