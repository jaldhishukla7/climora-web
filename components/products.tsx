"use client"

import Image from "next/image"
import Link from "next/link"
import { useRegion } from "@/components/region-provider"
import {
  Wind,
  Droplets,
  Thermometer,
  Fan,
  Cloud,
  Snowflake,
  Factory,
  Building2,
  Gauge,
  ArrowUpFromLine,
  ArrowRight,
  ChefHat,
  Armchair,
  Flame,
  ThermometerSnowflake,
  Zap,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ProKitchenImage } from "@/components/prokitchen-image"

interface ProductCardItem {
  icon: LucideIcon
  title: string
  description: string
  image: string
  slug: string
}

const hvacProducts: ProductCardItem[] = [
  {
    icon: Wind,
    title: "Air Handling Units",
    description:
      "Precision-engineered AHUs designed for optimal air quality, temperature control, and energy efficiency in demanding industrial environments.",
    image: "/images/products/ahu.jpg",
    slug: "air-handling-units",
  },
  {
    icon: Droplets,
    title: "Air Washer Units",
    description:
      "Advanced air washing systems that combine humidification and air cleaning for improved indoor air quality and comfort.",
    image: "/images/products/air-washer.jpg",
    slug: "air-washer-units",
  },
  {
    icon: Thermometer,
    title: "Dehumidifiers",
    description:
      "Industrial-grade dehumidification systems ensuring precise humidity control for sensitive manufacturing processes.",
    image: "/images/products/dehumidifier.jpg",
    slug: "dehumidifiers",
  },
  {
    icon: Snowflake,
    title: "Evaporative Cooling",
    description:
      "Water-evaporation cooling solutions utilizing natural evaporation processes for industrial and commercial spaces.",
    image: "/images/products/evaporative.jpg",
    slug: "evaporative-cooling",
  },
  {
    icon: Cloud,
    title: "Fresh Air Units",
    description:
      "High-performance fresh air handling systems providing continuous ventilation with energy recovery capabilities.",
    image: "/images/products/fresh-air.jpg",
    slug: "fresh-air-units",
  },
  {
    icon: Fan,
    title: "Fan Coil Units",
    description:
      "Compact and efficient FCUs delivering precise zone-level heating and cooling for commercial spaces.",
    image: "/images/products/fcu.jpg",
    slug: "fan-coil-units",
  },
  {
    icon: Factory,
    title: "Industrial Scrubbers",
    description:
      "Industrial air treatment systems removing particulates, mists, and fumes from process exhaust streams.",
    image: "/images/products/scrubber.jpg",
    slug: "industrial-scrubbers",
  },
  {
    icon: Building2,
    title: "Clean Room Systems",
    description:
      "Complete cleanroom HVAC solutions engineered for pharmaceutical, biotech, and semiconductor facilities.",
    image: "/images/products/cleanroom.jpg",
    slug: "clean-room-systems",
  },
  {
    icon: Gauge,
    title: "Ventilation Systems",
    description:
      "Comprehensive ventilation engineering for factories, warehouses, and commercial buildings.",
    image: "/images/products/ventilation.jpg",
    slug: "ventilation-systems",
  },
  {
    icon: ArrowUpFromLine,
    title: "Exhaust Units",
    description:
      "High-performance exhaust units designed to efficiently remove stale air, heat, fumes, and contaminants from industrial and commercial spaces.",
    image: "/images/products/exhaust-unit.jpg",
    slug: "exhaust-units",
  },
]

const biogasProducts: ProductCardItem[] = [
  {
    icon: ThermometerSnowflake,
    title: "Biogas Dehumidifier – Refrigerated Type",
    description:
      "Single-skid stainless steel refrigerated dehumidifier removing biogas moisture to protect gas engines from corrosion and cavitation.",
    image: "/images/products/biogas-dehumidifier-refrigerated.jpg",
    slug: "biogas-dehumidifier-refrigerated-type",
  },
  {
    icon: Flame,
    title: "Biogas Dryer – Heatless Type",
    description:
      "Fully automatic twin-tower molecular sieve desiccant dryer achieving -40°C dew point for CBG plants and biogas pipelines.",
    image: "/images/products/biogas-dryer-heatless.jpg",
    slug: "biogas-dryer-heatless-type",
  },
  {
    icon: Zap,
    title: "Biogas Dryer – Externally Heated Type",
    description:
      "Advanced externally heated twin-tower biogas dryer using dry hot biogas regeneration for dew points down to -60°C with very low purge loss.",
    image: "/images/products/biogas-dryer-externally-heated.jpg",
    slug: "biogas-dryer-externally-heated-type",
  },
]

function ProductCard({
  product,
  href,
  isWideRow = false,
  imageHeightClass = "h-44 w-full",
  sizes,
}: {
  product: ProductCardItem
  href: (path: string) => string
  isWideRow?: boolean
  imageHeightClass?: string
  sizes: string
}) {
  const Icon = product.icon
  return (
    <Link
      href={href(`/products/${product.slug}`)}
      className={`group relative bg-white dark:bg-[#161942] rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 dark:border-white/10 transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A] ${
        isWideRow ? "lg:col-span-2 lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#1a1b4b] shrink-0 ${
          isWideRow ? "h-48 lg:h-auto lg:w-52 xl:w-60" : imageHeightClass
        }`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes={sizes}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b]/80 to-transparent" />
        <div className="absolute bottom-3.5 left-3.5">
          <div className="w-10 h-10 rounded-full bg-[#2ECC9A] flex items-center justify-center shadow-lg">
            <Icon className="h-5 w-5 text-[#1a1b4b]" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-lg font-bold text-[#2B2D8E] dark:text-white mb-2 group-hover:text-[#4A4CC8] dark:group-hover:text-[#2ECC9A] transition-colors">
            {product.title}
          </h4>
          <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
            {product.description}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#117A5A] dark:text-[#2ECC9A] group-hover:gap-2.5 transition-all">
          <span>View Details</span>
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

export function Products() {
  const { href } = useRegion()
  return (
    <section
      id="products"
      className="py-20 md:py-28 bg-white dark:bg-[#0b0d26] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Our Solutions
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-5 text-balance">
            Comprehensive HVAC, Biogas, Kitchen &amp; Urban Furniture Range
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-lg max-w-3xl mx-auto text-pretty">
            From precision air handling, cleanroom systems, and biogas dehumidifiers &amp; dryers
            to Climora ProKitchen commercial kitchen equipment and Climora ClinoX metal urban
            furniture. Every product is quoted on request.
          </p>
        </div>

        {/* Group 1: HVAC & Air Systems (4 + 4 + 2 wide horizontal cards = zero empty space) */}
        <div className="mb-16">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/15 pb-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#2B2D8E] dark:text-white">
              HVAC &amp; Air Systems
            </h3>
            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-slate-300">
              10 Equipment Categories
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hvacProducts.map((product, index) => {
              const isWideRow = index >= 8
              return (
                <ProductCard
                  key={product.slug}
                  product={product}
                  href={href}
                  isWideRow={isWideRow}
                  sizes={
                    isWideRow
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                />
              )
            })}
          </div>
        </div>

        {/* Group 2: Biogas Dehumidifiers & Dryers */}
        <div className="mb-16">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/15 pb-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#2B2D8E] dark:text-white">
              Biogas Dehumidifiers &amp; Dryers
            </h3>
            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-slate-300">
              3 Equipment Solutions
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {biogasProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                href={href}
                imageHeightClass="h-52 w-full"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ))}
          </div>
        </div>

        {/* Group 3: Commercial Kitchens */}
        <div>
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/15 pb-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#2B2D8E] dark:text-white">
              Commercial Kitchens
            </h3>
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide rounded-full bg-[#2ECC9A] text-[#1a1b4b]">
              New Lineup
            </span>
          </div>

          <Link
            href={href("/products/climora-prokitchen")}
            className="group relative bg-[#1a1b4b] dark:bg-[#161942] border border-transparent dark:border-white/15 text-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 grid lg:grid-cols-12 items-stretch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
          >
            <div className="lg:col-span-6 relative min-h-[260px] bg-[#1a1b4b] overflow-hidden">
              <ProKitchenImage
                src="/images/prokitchen/00-prokitchen-hero.jpeg"
                alt="Climora ProKitchen commercial kitchen equipment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a1b4b]/40 to-transparent" />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A] flex items-center justify-center">
                  <ChefHat className="h-5 w-5 text-[#1a1b4b]" aria-hidden="true" />
                </div>
                <span className="text-[#2ECC9A] text-xs font-bold uppercase tracking-wider">
                  Commercial Kitchens
                </span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Climora ProKitchen
              </h4>
              <p className="text-white/85 leading-relaxed mb-6">
                One coordinated lineup covering cooking ranges, tandoors, bulk cookers, steamers,
                bain maries, prep machines, refrigeration, warewashing, bakery, fast food, and
                custom stainless fabrication. Quoted on request.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#2ECC9A] group-hover:gap-3 transition-all">
                <span>Explore ProKitchen Lineup</span>
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>

        {/* Group 4: Metal Urban Furniture (Climora ClinoX) */}
        <div className="mt-16">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/15 pb-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#2B2D8E] dark:text-white">
              Metal Urban Furniture
            </h3>
            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide rounded-full bg-[#2ECC9A] text-[#1a1b4b]">
              New Lineup
            </span>
          </div>

          <Link
            href={href("/products/clinox")}
            className="group relative bg-[#1a1b4b] dark:bg-[#161942] border border-transparent dark:border-white/15 text-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 grid lg:grid-cols-12 items-stretch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
          >
            <div className="lg:col-span-6 relative min-h-[260px] bg-[#1a1b4b] overflow-hidden">
              <ProKitchenImage
                src="/images/clinox/clinox-urban-furniture.jpg"
                alt="Climora ClinoX commercial metal urban furniture lineup including benches, planters and bollards"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a1b4b]/40 to-transparent" />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A] flex items-center justify-center">
                  <Armchair className="h-5 w-5 text-[#1a1b4b]" aria-hidden="true" />
                </div>
                <span className="text-[#2ECC9A] text-xs font-bold uppercase tracking-wider">
                  Metal Urban Furniture
                </span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Climora ClinoX
              </h4>
              <p className="text-white/85 leading-relaxed mb-6">
                One coordinated lineup covering outdoor &amp; park benches, architectural planter
                boxes, SS 304/316 bollards, litter &amp; recycling bins, bus &amp; car parking
                shelters, pergolas, canteen tables, and street lighting. Custom fabricated on
                request.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#2ECC9A] group-hover:gap-3 transition-all">
                <span>Explore ClinoX Lineup</span>
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
