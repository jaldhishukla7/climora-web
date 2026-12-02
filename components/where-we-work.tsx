"use client"

import Link from "next/link"
import { MapPin, Phone, ArrowRight } from "lucide-react"
import { useRegion } from "@/components/region-provider"
import { company } from "@/lib/site-config"

export function WhereWeWork() {
  const { region, indiaEnabled } = useRegion()

  const offices = indiaEnabled
    ? region === "india"
      ? [company.regions.india, company.regions.us]
      : [company.regions.us, company.regions.india]
    : [company.regions.us]

  return (
    <section
      id="where-we-work"
      className="py-16 md:py-24 bg-[#f8f9ff] dark:bg-[#111336] border-t border-gray-200 dark:border-white/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Our Offices
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2B2D8E] dark:text-white mt-2 mb-3">
            Where we work
          </h2>
          <p className="text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
            {indiaEnabled
              ? "Serving commercial and industrial projects across the United States and India."
              : "Serving commercial and industrial projects across the United States."}
          </p>
        </div>

        <div
          className={`grid gap-8 ${offices.length > 1 ? "md:grid-cols-2 max-w-4xl mx-auto" : "max-w-xl mx-auto"
            }`}
        >
          {offices.map((office) => (
            <div
              key={office.id}
              className="bg-white dark:bg-[#161942] rounded-2xl p-8 border border-[#2B2D8E]/15 dark:border-white/15 shadow-sm flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="text-2xl" aria-hidden="true">
                    {office.flag}
                  </span>
                  <h3 className="text-2xl font-bold text-[#2B2D8E] dark:text-white">
                    {office.label}
                  </h3>
                </div>
                <p className="font-semibold text-gray-800 dark:text-slate-100 mb-2">
                  {office.officeName}
                </p>
                <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-slate-300 mb-4">
                  <MapPin
                    className="h-4 w-4 text-[#117A5A] dark:text-[#2ECC9A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{office.cityLabel}</span>
                </div>
                <a
                  href={office.phoneHref}
                  aria-label={`${office.phoneDisplay} — Call ${office.label} office`}
                  className="inline-flex items-center gap-2 text-[#2B2D8E] dark:text-[#2ECC9A] font-semibold hover:text-[#117A5A] dark:hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A] rounded"
                >
                  <Phone className="h-4 w-4 text-[#117A5A] dark:text-[#2ECC9A]" aria-hidden="true" />
                  <span>{office.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <Link
                  href={`/contact?country=${encodeURIComponent(office.defaultCountry)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#2B2D8E] hover:bg-[#4A4CC8] dark:bg-[#2ECC9A] dark:text-[#1a1b4b] dark:hover:bg-[#25b889] text-white text-sm font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
                >
                  <span>Request a quote</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
