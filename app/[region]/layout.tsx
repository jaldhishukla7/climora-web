import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { RegionProvider } from "@/components/region-provider"
import {
  REGION_SLUGS,
  buildAbsoluteUrl,
  company,
  getRegionBySlug,
  regionAlternates,
  type RegionConfig,
} from "@/lib/site-config"

interface Props {
  params: Promise<{ region: string }>
}

// Only /us and /in exist — anything else (e.g. /fr) is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return REGION_SLUGS.map((region) => ({ region }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const r = getRegionBySlug(region)
  if (!r) return {}

  const title = `${company.legalName} | Commercial HVAC & ProKitchen Equipment`
  const alternates = regionAlternates("/", r.slug)

  return {
    title,
    description: r.metaDescription,
    alternates,
    openGraph: {
      type: "website",
      locale: r.ogLocale,
      url: alternates.canonical,
      siteName: company.legalName,
      title,
      description: r.metaDescription,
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
      title,
      description: r.metaDescription,
      images: [company.logoPath],
    },
  }
}

function buildOrganizationJsonLd(r: RegionConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: r.officeName,
    url: buildAbsoluteUrl(`/${r.slug}`),
    logo: buildAbsoluteUrl(company.logoPath),
    telephone: r.phones.length > 1 ? r.phones.map((p) => p.display) : r.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      ...r.postalAddress,
    },
  }
}

export default async function RegionLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ region: string }>
}>) {
  const { region } = await params
  const r = getRegionBySlug(region)
  if (!r) notFound()

  return (
    <RegionProvider slug={r.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationJsonLd(r)) }}
      />
      {children}
    </RegionProvider>
  )
}
