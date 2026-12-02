import type { Metadata } from "next"
import { SITE_URL, company } from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Products } from "@/components/products"
import { ProKitchenTeaser } from "@/components/prokitchen-teaser"
import { Industries } from "@/components/industries"
import { Sustainability } from "@/components/sustainability"
import { WhyClimora } from "@/components/why-climora"
import { WhereWeWork } from "@/components/where-we-work"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"

export const metadata: Metadata = {
  title: `${company.legalName} | Commercial HVAC & Climora ProKitchen`,
  description:
    "Commercial HVAC equipment and Climora ProKitchen commercial kitchen packages from Climora Engimech LLC, serving projects in the United States and India. Quoted on request.",
  alternates: {
    canonical: SITE_URL,
  },
}

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <ProKitchenTeaser />
        <Industries />
        <Sustainability />
        <WhyClimora />
        <WhereWeWork />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
