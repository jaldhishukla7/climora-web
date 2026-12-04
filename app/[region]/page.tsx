import type { Metadata } from "next"
import { company, getRegionBySlug, regionAlternates } from "@/lib/site-config"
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

interface Props {
  params: Promise<{ region: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params
  const r = getRegionBySlug(region)
  if (!r) return {}

  return {
    title: `${company.legalName} | Commercial HVAC & Climora ProKitchen`,
    description: r.metaDescription,
    alternates: regionAlternates("/", r.slug),
  }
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
