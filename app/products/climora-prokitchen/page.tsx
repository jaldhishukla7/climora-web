import type { Metadata } from "next"
import { buildAbsoluteUrl, company } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ProKitchenPageClient } from "@/components/prokitchen-page-client"

const title = `Climora ProKitchen — Commercial Kitchen Equipment | ${company.legalName}`
const description =
  "Commercial kitchen equipment for restaurants, hotels, hospitals, canteens, bakeries and caterers in the US and India. Cooking, tandoor, bulk cooking, steamers, refrigeration, warewashing and more. Quoted on request."
const url = buildAbsoluteUrl("/products/climora-prokitchen")

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    siteName: company.legalName,
    locale: "en_US",
    alternateLocale: ["en_IN"],
    images: [
      {
        url: "/images/prokitchen/00-prokitchen-hero.jpeg",
        alt: "Climora ProKitchen commercial kitchen equipment",
      },
    ],
  },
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
