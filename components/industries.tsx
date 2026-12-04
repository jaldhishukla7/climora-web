"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRegion } from "@/components/region-provider"
import {
  Pill,
  UtensilsCrossed,
  FlaskConical,
  Shirt,
  Server,
  Building,
  Hotel,
  Soup,
  ArrowRight,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Industry {
  icon: LucideIcon
  title: string
  description: string
  image: string
  features: string[]
  href?: string
}

const industries: Industry[] = [
  {
    icon: Pill,
    title: "Pharmaceutical",
    description:
      "Controlled HVAC systems supporting clean environments for drug manufacturing and research facilities.",
    image: "/images/industries/pharma.jpg",
    features: ["Cleanroom HVAC", "HEPA Filtration", "Pressure Cascading"],
  },
  {
    icon: UtensilsCrossed,
    title: "Food Processing",
    description:
      "Temperature and humidity control solutions maintaining food processing hygiene and cold-storage conditions.",
    image: "/images/industries/food.jpg",
    features: ["Hygienic Design", "Cold Chain", "Process Ventilation"],
  },
  {
    icon: FlaskConical,
    title: "Chemical",
    description:
      "Specialized ventilation and air treatment systems for chemical processing facilities.",
    image: "/images/industries/chemical.jpg",
    features: ["Corrosion Resistant", "Fume Extraction", "Safety Controls"],
  },
  {
    icon: Shirt,
    title: "Textile",
    description:
      "Precision humidity control systems essential for textile manufacturing processes.",
    image: "/images/industries/textile.jpg",
    features: ["Humidity Control", "Dust Management", "Process Cooling"],
  },
  {
    icon: Server,
    title: "Data Centers",
    description:
      "High-efficiency cooling solutions ensuring reliable server room performance and thermal stability.",
    image: "/images/industries/datacenter.jpg",
    features: ["Precision Cooling", "Hot/Cold Aisle", "Redundancy"],
  },
  {
    icon: Building,
    title: "Commercial",
    description:
      "Energy-efficient HVAC systems for offices, retail centers, hospitals, and hospitality venues.",
    image: "/images/industries/commercial.jpg",
    features: ["Energy Efficient", "Comfort Zones", "Smart Controls"],
  },
  {
    icon: Hotel,
    title: "Hotels & Restaurants",
    description:
      "Climate control and commercial kitchen equipment packages for guest comfort, kitchen exhaust, and full-service kitchens.",
    image: "/images/industries/hotels.jpg",
    features: ["Guest Comfort", "Kitchen Exhaust", "Climora ProKitchen"],
    href: "/products/climora-prokitchen",
  },
  {
    icon: Soup,
    title: "Institutional & Canteen Kitchens",
    description:
      "Bulk cooking ranges, tilting cookers, steamers, service counters, and warewashing equipment built for high-volume institutional dining.",
    image: "/images/prokitchen/00-prokitchen-hero.jpeg",
    features: ["Hospitals", "Industrial Canteens", "Bulk Cooking"],
    href: "/products/climora-prokitchen",
  },
]

function IndustryCard({ industry }: { industry: Industry }) {
  const { href } = useRegion()
  const [isActive, setIsActive] = useState(false)
  const Icon = industry.icon

  const cardInner = (
    <div
      className="group relative h-[380px] rounded-2xl overflow-hidden bg-[#1a1b4b] shadow-md hover:shadow-xl transition-shadow"
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => {
        if (!industry.href) setIsActive((prev) => !prev)
      }}
    >
      <Image
        src={industry.image}
        alt={industry.title}
        fill
        className={`object-cover transition-transform duration-700 ${isActive ? "scale-105" : "scale-100"
          }`}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />

      <div
        className={`absolute inset-0 transition-colors duration-300 ${isActive
            ? "bg-gradient-to-t from-[#1a1b4b] via-[#1a1b4b]/85 to-[#1a1b4b]/45"
            : "bg-gradient-to-t from-[#1a1b4b]/95 via-[#1a1b4b]/65 to-[#1a1b4b]/20"
          }`}
      />

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-[#2ECC9A] flex items-center justify-center shrink-0">
            <Icon className="h-5 w-5 text-[#1a1b4b]" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-white leading-snug">{industry.title}</h3>
        </div>

        <p className="text-white/90 text-sm leading-relaxed mb-4 line-clamp-3">
          {industry.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {industry.features.map((feature) => (
            <span
              key={feature}
              className="px-2.5 py-1 bg-[#1a1b4b]/80 border border-[#2ECC9A]/60 rounded-full text-xs text-[#2ECC9A] font-medium"
            >
              {feature}
            </span>
          ))}
        </div>

        {industry.href && (
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2ECC9A]">
            <span>Explore Climora ProKitchen</span>
            <ArrowRight size={13} aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  )

  if (industry.href) {
    return (
      <Link
        href={href(industry.href)}
        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E]"
      >
        {cardInner}
      </Link>
    )
  }

  return cardInner
}

export function Industries() {
  return (
    <section id="industries" className="py-20 md:py-28 bg-white dark:bg-[#0b0d26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Industries We Serve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-5 text-balance">
            Specialized Solutions Across Sectors
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-lg max-w-3xl mx-auto text-pretty">
            From pharmaceutical cleanrooms and data centers to hospitality and institutional
            kitchens, Climora delivers equipment tailored to each application.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <IndustryCard key={industry.title} industry={industry} />
          ))}
        </div>
      </div>
    </section>
  )
}
