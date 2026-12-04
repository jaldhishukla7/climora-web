"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react"
import { useRegion } from "@/components/region-provider"
import { RegionCallButton } from "@/components/region-call-button"
import { ProKitchenImage } from "@/components/prokitchen-image"
import {
  prokitchenCategories,
  prokitchenHero,
  prokitchenLayoutSection,
} from "@/lib/prokitchen-data"

const stickyNavItems = [
  ...prokitchenCategories.map((c) => ({ id: c.id, label: c.shortLabel })),
  { id: prokitchenLayoutSection.id, label: prokitchenLayoutSection.shortLabel },
]

export function ProKitchenPageClient() {
  const { activeRegion, href } = useRegion()
  const [activeId, setActiveId] = useState<string>(prokitchenCategories[0].id)
  const navRef = useRef<HTMLElement | null>(null)
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const ids = stickyNavItems.map((item) => item.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-150px 0px -60% 0px",
        threshold: 0.05,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const navEl = navRef.current
    const activeChip = chipRefs.current[activeId]
    if (navEl && activeChip) {
      const targetLeft =
        activeChip.offsetLeft - navEl.clientWidth / 2 + activeChip.clientWidth / 2
      navEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      })
    }
  }, [activeId])

  return (
    <div className="bg-white dark:bg-[#0b0d26] transition-colors">
      {/* Hero */}
      <section className="relative bg-[#1a1b4b] pt-28 md:pt-36 pb-16 md:pb-24 min-h-[440px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <ProKitchenImage
            src={prokitchenHero.image}
            alt="Climora ProKitchen commercial kitchen equipment"
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b] via-[#1a1b4b]/80 to-[#1a1b4b]/65" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-white/80 text-xs mb-4">
            <Link href={href("/")} className="hover:text-[#2ECC9A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href={href("/#products")} className="hover:text-[#2ECC9A] transition-colors">
              Products
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-white font-medium">Climora ProKitchen</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 leading-tight">
            {prokitchenHero.heading}
          </h1>
          <p className="text-[#2ECC9A] text-xl sm:text-2xl font-semibold mb-6">
            {prokitchenHero.subheading}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {prokitchenHero.chips.map((chip) => (
              <span
                key={chip}
                className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-medium backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Verbatim Intro */}
      <section className="bg-[#f8f9ff] dark:bg-[#111336] border-b border-gray-200 dark:border-white/10 py-12 md:py-16 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-gray-800 dark:text-slate-200">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white">
            Climora ProKitchen — Commercial Kitchen Equipment
          </h2>
          <p className="text-base sm:text-lg leading-relaxed">
            Climora ProKitchen is the commercial kitchen equipment lineup from Climora Engimech LLC: one complete lineup covering every working zone of a professional kitchen, so a new opening or a refit can be specified as one coordinated package instead of a patchwork of single items. The lineup covers cooking ranges and hot plates, tandoors and Indian cuisine specialty equipment, bulk cooking and steamers, bain marie and service, preparation machines, refrigeration, wash area and warewashing, bakery and display, fast food, and catering, counters, and dining.
          </p>
          <p className="text-base leading-relaxed text-gray-700 dark:text-slate-300">
            Gas and electric options run across the cooking, steaming, and bakery ranges, stainless-steel fabrication covers tables, counters, racks, and wash equipment, and custom sizes are available on most fabricated items. Layout and design support is included. ProKitchen serves restaurants, hotels, resorts and clubs, industrial canteens, hospitals and institutional dining, bakeries, cafes and coffee shops, quick-service restaurants and food courts, and caterers, kiosks, and food wagons.
          </p>
          <p className="text-base leading-relaxed text-gray-800 dark:text-slate-100 font-medium">
            Quoted on request — no prices are published. Final specification, including dimensions, fuel or power, and configuration, is confirmed on your quotation before ordering.{" "}
            {activeRegion.phones.map((p, idx) => (
              <span key={p.href}>
                {idx > 0 && " or "}
                <a
                  href={p.href}
                  aria-label={`Call ${p.display} — ${activeRegion.officeName}`}
                  className="text-[#2B2D8E] dark:text-[#2ECC9A] underline font-semibold hover:text-[#117A5A] dark:hover:text-white"
                >
                  {`Call ${p.display}`}
                </a>
              </span>
            ))}
            , or{" "}
            <Link
              href={href("/contact?topic=prokitchen")}
              className="text-[#2B2D8E] dark:text-[#2ECC9A] underline font-semibold hover:text-[#117A5A] dark:hover:text-white"
            >
              use the contact form
            </Link>{" "}
            and select &quot;Commercial kitchen — Climora ProKitchen.&quot;
          </p>
        </div>
      </section>

      {/* Sticky Category Bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-[#0f1130]/95 backdrop-blur-md border-b border-gray-200 dark:border-white/10 shadow-sm transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            ref={navRef}
            aria-label="ProKitchen categories"
            className="flex items-center gap-2 py-3 overflow-x-auto"
          >
            {stickyNavItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    chipRefs.current[item.id] = el
                  }}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A] ${
                    isActive
                      ? "bg-[#2B2D8E] text-white dark:bg-[#2ECC9A] dark:text-[#1a1b4b] font-semibold"
                      : "bg-[#f8f9ff] dark:bg-white/10 text-[#2B2D8E] dark:text-slate-100 hover:bg-[#2B2D8E]/10 dark:hover:bg-white/20 border border-[#2B2D8E]/15 dark:border-white/15"
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Category Sections (01 - 14) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {prokitchenCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-36 md:scroll-mt-40 border-b border-gray-100 dark:border-white/10 pb-14 last:border-b-0"
          >
            <div className="mb-8 max-w-4xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mb-3">
                {category.title}
              </h2>
              <p className="text-gray-700 dark:text-slate-300 leading-relaxed">{category.intro}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item) => {
                const quoteUrl = href(`/contact?topic=prokitchen&item=${encodeURIComponent(item.name)}`)
                return (
                  <article
                    key={`${category.id}-${item.name}`}
                    className="bg-white dark:bg-[#161942] border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="relative bg-white aspect-[4/3] w-full overflow-hidden border-b border-gray-100 dark:border-white/10">
                      <div className="absolute inset-4 flex items-center justify-center">
                        <ProKitchenImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#2B2D8E] dark:text-white mb-1.5">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10 gap-2">
                        <span className="text-xs font-medium text-gray-600 dark:text-slate-300">
                          Quoted on request.
                        </span>
                        <Link
                          href={quoteUrl}
                          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#117A5A] dark:text-[#2ECC9A] hover:text-[#2B2D8E] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] dark:focus-visible:ring-[#2ECC9A] rounded"
                        >
                          <span>Request a quote</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {category.alsoAvailable && (
              <p className="mt-6 text-sm text-gray-600 dark:text-slate-300 leading-relaxed bg-[#f8f9ff] dark:bg-[#161942] rounded-xl px-4 py-3 border border-gray-200 dark:border-white/10">
                {category.alsoAvailable}
              </p>
            )}
          </section>
        ))}

        {/* Section 15: Layout, design and how to order */}
        <section
          id={prokitchenLayoutSection.id}
          className="scroll-mt-36 md:scroll-mt-40 pt-4 space-y-10"
        >
          <div className="max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mb-3">
              {prokitchenLayoutSection.title}
            </h2>
            <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
              {prokitchenLayoutSection.intro}
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: 5-step horizontal timeline (vertical on mobile) */}
            <div className="lg:col-span-7 bg-[#f8f9ff] dark:bg-[#161942] rounded-2xl p-6 sm:p-8 border border-[#2B2D8E]/10 dark:border-white/15">
              <h3 className="text-lg font-bold text-[#2B2D8E] dark:text-white mb-6">
                {prokitchenLayoutSection.stepsHeading}
              </h3>
              <ol className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-3">
                {prokitchenLayoutSection.steps.map((step, index) => (
                  <li key={step} className="relative flex md:flex-col items-start md:items-center gap-3 md:text-center">
                    <div className="w-9 h-9 rounded-full bg-[#2B2D8E] dark:bg-[#2ECC9A] text-white dark:text-[#1a1b4b] font-bold text-sm flex items-center justify-center shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium text-gray-800 dark:text-slate-200 leading-snug">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: How to specify checklist */}
            <div className="lg:col-span-5 bg-white dark:bg-[#161942] rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/15 shadow-sm">
              <h3 className="text-lg font-bold text-[#2B2D8E] dark:text-white mb-5">
                {prokitchenLayoutSection.checklistHeading}
              </h3>
              <ul className="space-y-3.5">
                {prokitchenLayoutSection.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-gray-700 dark:text-slate-200 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed">
            {prokitchenLayoutSection.footnote}
          </p>

          {/* Closing CTA Band */}
          <div className="bg-[#2B2D8E] text-white rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {prokitchenLayoutSection.cta.heading}
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              {prokitchenLayoutSection.cta.body}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href={href("/contact?topic=prokitchen")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#2B2D8E] hover:bg-[#f8f9ff] font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B2D8E]"
              >
                <span>{prokitchenLayoutSection.cta.buttonLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <RegionCallButton
                showNumber
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B2D8E]"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
