import type { Metadata } from "next"
import { company, getRegionBySlug, regionAlternates } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ProKitchenPageClient } from "@/components/prokitchen-page-client"

interface Props {
  params: Promise<{ region: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const r = getRegionBySlug(region)
  if (!r) return {}

  const title = `Climora ProKitchen — Commercial Kitchen Equipment | ${company.legalName}`
  const where = r.id === "us" ? "across the United States" : "across India"
  const description = `Commercial kitchen equipment for restaurants, hotels, hospitals, canteens, bakeries and caterers ${where}. Cooking, tandoor, bulk cooking, steamers, refrigeration, warewashing and more. Quoted on request.`
  const alternates = regionAlternates("/products/climora-prokitchen", r.slug)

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
          url: "/images/prokitchen/00-prokitchen-hero.jpeg",
          alt: "Climora ProKitchen commercial kitchen equipment",
        },
      ],
    },
  }
}

export default function ClimoraProKitchenPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0b0d26] transition-colors">
      <Navbar solid />
      <main className="flex-1">
        <ProKitchenPageClient />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
