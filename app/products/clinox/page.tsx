import type { Metadata } from "next"
import { buildAbsoluteUrl, company } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ClinoxPageClient } from "@/components/clinox-page-client"

const title = `Climora ClinoX — Metal Urban Furniture & Street Products | ${company.legalName}`
const description =
  "Climora ClinoX metal urban furniture lineup across the United States: park benches, architectural planters, stainless steel bollards, outdoor dustbins, bus shelters, car sheds, pergolas, and canteen tables. Quoted on request."
const canonical = buildAbsoluteUrl("/products/clinox")

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: "website",
    url: canonical,
    title,
    description,
    siteName: company.legalName,
    locale: company.ogLocale,
    images: [
      {
        url: "/images/clinox/clinox-urban-furniture.jpg",
        alt: "Climora ClinoX commercial metal urban furniture",
      },
    ],
  },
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
