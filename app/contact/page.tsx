import { Suspense } from "react"
import type { Metadata } from "next"
import { buildAbsoluteUrl, company } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ContactPageClient } from "@/components/contact-page-client"

const title = `Contact Us | ${company.legalName}`
const description =
  "Contact Climora Engimech LLC for commercial HVAC systems and Climora ProKitchen commercial kitchen equipment quotations in the United States and India."
const url = buildAbsoluteUrl("/contact")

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
        url: company.logoPath,
        alt: company.legalName,
      },
    ],
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff] dark:bg-[#0b0d26] transition-colors">
      <Navbar solid />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="pt-36 pb-20 text-center text-[#2B2D8E] font-medium">
              Loading contact form...
            </div>
          }
        >
          <ContactPageClient />
        </Suspense>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
