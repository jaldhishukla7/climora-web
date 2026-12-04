"use client"

import Link from "next/link"
import {
  MapPin,
  Phone,
  ArrowRight,
  Building2,
  CheckCircle2,
  MessageCircle,
} from "lucide-react"
import { useRegion } from "@/components/region-provider"

export function WhereWeWork() {
  const { activeRegion, href } = useRegion()

  const processHighlights = [
    {
      title: "Project-specific sizing",
      detail: `Specify airflow in ${activeRegion.primaryAirflowUnit}, static pressure, or kitchen layout requirements.`,
    },
    {
      title: "HVAC, ProKitchen & ClinoX packages",
      detail: "Coordinated air handling, cleanroom, commercial kitchen, and metal urban furniture equipment.",
    },
    {
      title: "Quoted on request",
      detail: "Every unit and package is confirmed by quotation and project submittal before ordering.",
    },
  ]

  return (
    <section
      id="where-we-work"
      className="py-20 md:py-28 bg-[#f8f9ff] dark:bg-[#111336] border-t border-gray-200 dark:border-white/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Our Office
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-4 text-balance">
            {`Serving ${activeRegion.label}`}
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
            {activeRegion.servingText}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Office Details, Process Highlights & CTAs */}
          <div className="lg:col-span-6 bg-white dark:bg-[#161942] rounded-2xl p-7 sm:p-9 border border-[#2B2D8E]/15 dark:border-white/15 shadow-sm flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2B2D8E]/10 dark:bg-[#2ECC9A]/20 text-[#2B2D8E] dark:text-[#2ECC9A] text-xs font-semibold uppercase tracking-wide mb-3">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{`${activeRegion.label} Office`}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white">
                  {activeRegion.officeName}
                </h3>
              </div>

              {/* Full Address */}
              <div className="flex items-start gap-3 text-gray-700 dark:text-slate-200 text-sm sm:text-base">
                <MapPin
                  className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="leading-relaxed">
                  {activeRegion.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Direct Contact Links */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {activeRegion.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    aria-label={`${p.display} — Call ${activeRegion.officeName}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f8f9ff] dark:bg-white/10 border border-[#2B2D8E]/15 dark:border-white/15 text-[#2B2D8E] dark:text-[#2ECC9A] text-sm font-semibold hover:border-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
                  >
                    <Phone className="h-4 w-4 text-[#117A5A] dark:text-[#2ECC9A]" aria-hidden="true" />
                    <span>{p.display}</span>
                  </a>
                ))}

                {activeRegion.whatsappEnabled && (
                  <a
                    href={`https://wa.me/${activeRegion.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp — Message ${activeRegion.officeName}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#117A5A] dark:text-[#2ECC9A] text-sm font-semibold hover:bg-[#25D366]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              {/* Submittal & Quotation Highlights */}
              <div className="pt-5 border-t border-gray-100 dark:border-white/10 space-y-3.5">
                {processHighlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#2B2D8E] dark:text-white">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={href("/contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2B2D8E] hover:bg-[#4A4CC8] dark:bg-[#2ECC9A] dark:text-[#1a1b4b] dark:hover:bg-[#25b889] text-white text-sm font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
              >
                <span>Request a quote</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {activeRegion.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  aria-label={`Call ${p.display} — ${activeRegion.officeName}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2ECC9A] hover:bg-[#25b889] dark:bg-white/10 dark:hover:bg-white/20 text-[#1a1b4b] dark:text-white text-sm font-bold rounded-full border border-transparent dark:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A]"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{`Call ${p.display}`}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Embedded Office Map */}
          <div className="lg:col-span-6 bg-white dark:bg-[#161942] rounded-2xl border border-[#2B2D8E]/15 dark:border-white/15 shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#2B2D8E] dark:text-white">
                  {activeRegion.cityLabel}
                </p>
                <p className="text-xs text-gray-600 dark:text-slate-300">
                  {activeRegion.mapQuery}
                </p>
              </div>
              <Link
                href={href("/contact")}
                className="text-xs font-semibold text-[#117A5A] dark:text-[#2ECC9A] hover:underline shrink-0"
              >
                Full contact &amp; inquiry →
              </Link>
            </div>
            <div className="relative flex-1 min-h-[320px] lg:min-h-[380px] bg-gray-100 dark:bg-[#0f1130]">
              <iframe
                title={`${activeRegion.officeName} location map — ${activeRegion.mapQuery}`}
                src={activeRegion.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
