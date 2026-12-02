import type { Metadata, Viewport } from "next"
import { Sora, DM_Sans, Space_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { RegionProvider } from "@/components/region-provider"
import { SITE_URL, buildAbsoluteUrl, company } from "@/lib/site-config"
import "./globals.css"

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
})

const defaultTitle = `${company.legalName} | Commercial HVAC & ProKitchen Equipment`
const defaultDescription =
  "Climora Engimech LLC supplies commercial HVAC, air handling, cleanroom, ventilation, and Climora ProKitchen commercial kitchen equipment in the United States and India. Quoted on request."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: defaultDescription,
  keywords: [
    "Climora Engimech LLC",
    "Climora ProKitchen",
    "commercial HVAC",
    "air handling units",
    "cleanroom HVAC",
    "ventilation systems",
    "commercial kitchen equipment",
  ],
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      {
        url: company.logoPath,
        type: "image/png",
      },
    ],
    apple: company.logoPath,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_IN"],
    url: SITE_URL,
    siteName: company.legalName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: company.logoPath,
        width: 512,
        height: 512,
        alt: `${company.legalName} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [company.logoPath],
  },
}

export const viewport: Viewport = {
  themeColor: "#2B2D8E",
  width: "device-width",
  initialScale: 1,
}

function buildOrganizationJsonLd() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    url: SITE_URL,
    logo: buildAbsoluteUrl(company.logoPath),
    telephone: company.regions.us.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "155 Willowbrook Blvd, Ste 110 #8935",
      addressLocality: "Wayne",
      addressRegion: "NJ",
      postalCode: "07470",
      addressCountry: "US",
    },
  }

  if (company.regions.india.enabled) {
    org.department = [
      {
        "@type": "Organization",
        name: company.regions.india.officeName,
        telephone: company.regions.india.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: "13, Maruti Estate, Rd Number 52, GIDC Odhav",
          addressLocality: "Ahmedabad",
          addressRegion: "GJ",
          postalCode: "382415",
          addressCountry: "IN",
        },
      },
    ]
  }

  return org
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationJsonLd = buildOrganizationJsonLd()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${dmSans.variable} ${spaceMono.variable} bg-background`}
    >
      <head>
        <link rel="preload" as="image" href="/images/hero-hvac.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-foreground dark:bg-[#0b0d26] dark:text-slate-100 transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <RegionProvider>{children}</RegionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
