import type { Metadata, Viewport } from "next"
import { Sora, DM_Sans, Space_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: company.metaDescription,
  alternates: {
    canonical: buildAbsoluteUrl("/"),
  },
  keywords: [
    "Climora Engimech LLC",
    "Climora ProKitchen",
    "Climora ClinoX",
    "commercial HVAC",
    "air handling units",
    "cleanroom HVAC",
    "ventilation systems",
    "commercial kitchen equipment",
  ],
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  openGraph: {
    type: "website",
    locale: company.ogLocale,
    url: buildAbsoluteUrl("/"),
    siteName: company.legalName,
    title: defaultTitle,
    description: company.metaDescription,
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
    description: company.metaDescription,
    images: [company.logoPath],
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
}

export const viewport: Viewport = {
  themeColor: "#2B2D8E",
  width: "device-width",
  initialScale: 1,
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.officeName,
  url: buildAbsoluteUrl("/"),
  logo: buildAbsoluteUrl(company.logoPath),
  telephone: company.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    ...company.postalAddress,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${dmSans.variable} ${spaceMono.variable} bg-background`}
    >
      <head>
        <link rel="preload" as="image" href="/images/hero-hvac.jpg" />
      </head>
      <body className="font-sans antialiased bg-white text-foreground dark:bg-[#0b0d26] dark:text-slate-100 transition-colors duration-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
