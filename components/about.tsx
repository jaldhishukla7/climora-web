"use client"

import Image from "next/image"
import { Lightbulb, Target, Users, MapPin, FileCheck2 } from "lucide-react"
import { useRegion } from "@/components/region-provider"

export function About() {
  const { indiaEnabled } = useRegion()

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[#f8f9ff] dark:bg-[#111336] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[380px] md:h-[480px] rounded-2xl overflow-hidden shadow-2xl bg-[#1a1b4b]">
              <Image
                src="/images/about-hvac.jpg"
                alt="Climora Engimech LLC commercial HVAC engineering"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b]/50 to-transparent" />
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              About Climora
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-6 text-balance">
              Where Climate Science Meets Engineering Innovation
            </h2>
            <p className="text-gray-700 dark:text-slate-200 text-lg leading-relaxed mb-5">
              Climora Engimech LLC brings climate engineering expertise and practical equipment
              delivery together for commercial and industrial facilities. We supply air handling,
              fresh-air, ventilation, exhaust, air washer, and process-air systems alongside the
              Climora ProKitchen commercial kitchen equipment lineup.
            </p>
            <p className="text-gray-700 dark:text-slate-200 text-lg leading-relaxed mb-6">
              Every facility has distinct airflow, space, and utility requirements. We specify and
              quote each project individually so the equipment fits your layout and operating needs.
            </p>

            {/* Offices & Submittal Lines (replacing stats) */}
            <div className="bg-white dark:bg-[#161942] rounded-xl p-5 border border-[#2B2D8E]/10 dark:border-white/15 shadow-sm mb-8 space-y-3">
              <div className="flex items-center gap-3 text-[#2B2D8E] dark:text-white font-semibold text-sm sm:text-base">
                <MapPin className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0" aria-hidden="true" />
                <span>
                  {indiaEnabled
                    ? "Offices: Wayne, NJ (US) and Ahmedabad (India)"
                    : "Office: Wayne, NJ (US)"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#2B2D8E] dark:text-white font-semibold text-sm sm:text-base">
                <FileCheck2 className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0" aria-hidden="true" />
                <span>Engineered to project-specific submittals</span>
              </div>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-white dark:bg-[#161942] shadow-sm border border-gray-100 dark:border-white/10">
                <div className="w-12 h-12 rounded-full bg-[#2ECC9A]/20 flex items-center justify-center mb-3">
                  <Lightbulb className="h-6 w-6 text-[#117A5A] dark:text-[#2ECC9A]" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[#2B2D8E] dark:text-white">Innovation First</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Modern HVAC &amp; kitchen systems
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-white dark:bg-[#161942] shadow-sm border border-gray-100 dark:border-white/10">
                <div className="w-12 h-12 rounded-full bg-[#4A4CC8]/15 dark:bg-[#2ECC9A]/20 flex items-center justify-center mb-3">
                  <Target className="h-6 w-6 text-[#2B2D8E] dark:text-[#2ECC9A]" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[#2B2D8E] dark:text-white">Precision Focus</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Project-matched sizing
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-white dark:bg-[#161942] shadow-sm border border-gray-100 dark:border-white/10">
                <div className="w-12 h-12 rounded-full bg-[#2B2D8E]/10 dark:bg-[#2ECC9A]/20 flex items-center justify-center mb-3">
                  <Users className="h-6 w-6 text-[#2B2D8E] dark:text-[#2ECC9A]" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[#2B2D8E] dark:text-white">Dedicated Support</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Submittals &amp; layout help
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
