import type { Metadata } from "next"
import { company, getRegionBySlug, regionAlternates } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ClinoxPageClient } from "@/components/clinox-page-client"

interface Props {
  params: Promise<{ region: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const r = getRegionBySlug(region)
  if (!r) return {}

  const title = `Climora ClinoX — Metal Urban Furniture & Street Products | ${company.legalName}`
  const where = r.id === "us" ? "across the United States" : "across India"
  const description = `Climora ClinoX metal urban furniture lineup ${where}: park benches, architectural planters, stainless steel bollards, outdoor dustbins, bus shelters, car sheds, pergolas, and canteen tables. Quoted on request.`
  const alternates = regionAlternates("/products/clinox", r.slug)

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title,
      description,
      siteName: company.legalName,
      locale: r.ogLocale,
      images: [
        {
          url: "/images/clinox/clinox-urban-furniture.jpg",
          alt: "Climora ClinoX commercial metal urban furniture",
        },
      ],
    },
  }
}

export default function ClimoraClinoxPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0b0d26] transition-colors">
      <Navbar solid />
      <main className="flex-1">
        <ClinoxPageClient />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
