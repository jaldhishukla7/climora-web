"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { prokitchenTeaser } from "@/lib/prokitchen-data"
import { ProKitchenImage } from "@/components/prokitchen-image"
import { RegionCallButton } from "@/components/region-call-button"
import { useRegion } from "@/components/region-provider"

export function ProKitchenTeaser() {
  const { href } = useRegion()
  return (
    <section
      id="prokitchen"
      className="py-20 md:py-28 bg-[#f8f9ff] dark:bg-[#111336] border-y border-[#2B2D8E]/10 dark:border-white/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            {prokitchenTeaser.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-5 text-balance">
            {prokitchenTeaser.heading}
          </h2>
          <p className="text-gray-700 dark:text-slate-200 text-lg leading-relaxed mb-6">
            {prokitchenTeaser.body}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {prokitchenTeaser.chips.map((chip) => (
              <span
                key={chip}
                className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#161942] border border-[#2B2D8E]/15 dark:border-white/15 text-[#2B2D8E] dark:text-white text-xs sm:text-sm font-semibold shadow-xs"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Row of 6 product photos (cut-outs stay on white card container) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {prokitchenTeaser.featuredPhotos.map((photo) => (
            <Link
              key={photo.name}
              href={href("/products/climora-prokitchen")}
              className="group bg-white dark:bg-[#161942] rounded-2xl border border-gray-200 dark:border-white/15 p-3 shadow-sm hover:shadow-md transition-all flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
            >
              <div className="relative aspect-square w-full bg-white rounded-xl overflow-hidden mb-2.5">
                <div className="absolute inset-2 flex items-center justify-center">
                  <ProKitchenImage
                    src={photo.image}
                    alt={photo.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <p className="text-xs font-semibold text-[#2B2D8E] dark:text-white text-center leading-snug">
                {photo.name}
              </p>
            </Link>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={href("/products/climora-prokitchen")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2B2D8E] hover:bg-[#4A4CC8] dark:bg-white dark:text-[#1a1b4b] dark:hover:bg-slate-100 text-white font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] focus-visible:ring-offset-2"
          >
            <span>Explore ProKitchen</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <RegionCallButton showNumber />
        </div>
      </div>
    </section>
  )
}
