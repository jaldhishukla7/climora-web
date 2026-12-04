"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react"
import { useRegion } from "@/components/region-provider"
import { RegionCallButton } from "@/components/region-call-button"
import { ProKitchenImage } from "@/components/prokitchen-image"
import { CLINOX_HERO_IMAGE, getClinoxContent } from "@/lib/clinox-data"

const CUSTOMIZATION_ICONS = [Layers, Wrench, Sparkles, ShieldCheck] as const

export function ClinoxPageClient() {
  const { region, activeRegion, href } = useRegion()
  const clinox = getClinoxContent(region)
  const [activeId, setActiveId] = useState<string>(clinox.categories[0].id)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const navRef = useRef<HTMLElement | null>(null)
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const ids = [
      ...clinox.categories.map((c) => c.id),
      "materials-customization",
    ]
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
  }, [clinox.categories])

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

  const stickyItems = [
    ...clinox.categories.map((c) => ({ id: c.id, label: c.name })),
    { id: "materials-customization", label: "Materials & Customization" },
  ]

  return (
    <div className="bg-white dark:bg-[#0b0d26] transition-colors">
      {/* Hero Banner */}
      <section className="relative bg-[#1a1b4b] pt-28 md:pt-36 pb-16 md:pb-24 min-h-[440px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <ProKitchenImage
            src={CLINOX_HERO_IMAGE}
            alt="Climora ClinoX commercial metal urban furniture in a landscaped plaza"
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1b4b]/95 via-[#1a1b4b]/85 to-[#1a1b4b]/70" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-white/80 text-xs mb-4"
          >
            <Link href={href("/")} className="hover:text-[#2ECC9A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href={href("/#products")} className="hover:text-[#2ECC9A] transition-colors">
              Products
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-white font-medium">{clinox.brand}</span>
          </nav>

          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2ECC9A] text-[#1a1b4b] text-[11px] font-bold uppercase tracking-wider mb-4">
            New Lineup
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 leading-tight">
            {clinox.brand}
          </h1>
          <p className="text-[#2ECC9A] text-xl sm:text-2xl font-semibold mb-4">
            {clinox.subtitle}
          </p>
          <p className="text-white/90 text-base sm:text-lg max-w-3xl leading-relaxed mb-6">
            {clinox.heroSummary}
          </p>

          <div className="flex flex-wrap gap-2.5 mb-8">
            {clinox.pills.map((pill) => (
              <span
                key={pill}
                className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-medium backdrop-blur-sm"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href={href("/contact?topic=clinox")}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#2B2D8E] hover:bg-[#f8f9ff] font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
            >
              <span>Request ClinoX Quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <RegionCallButton
              showNumber
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            />
          </div>
        </div>
      </section>

      {/* Editorial Overview + 4 Highlights */}
      <section className="bg-[#f8f9ff] dark:bg-[#111336] border-b border-gray-200 dark:border-white/10 py-14 md:py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5 text-gray-800 dark:text-slate-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white">
              {clinox.overviewHeading}
            </h2>
            {clinox.overviewParagraphs.map((para, i) => (
              <p
                key={i}
                className="text-base sm:text-lg leading-relaxed text-gray-700 dark:text-slate-300"
              >
                {para}
              </p>
            ))}
            <p className="text-base font-medium text-gray-800 dark:text-slate-100">
              Quoted on request — no prices are published.{" "}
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
                href={href("/contact?topic=clinox")}
                className="text-[#2B2D8E] dark:text-[#2ECC9A] underline font-semibold hover:text-[#117A5A] dark:hover:text-white"
              >
                use the contact form
              </Link>{" "}
              and select &quot;Metal urban furniture - Climora ClinoX.&quot;
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clinox.highlights.map((h) => (
              <div
                key={h.number}
                className="rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161942] p-6 shadow-sm"
              >
                <span className="font-mono text-2xl font-bold text-[#117A5A] dark:text-[#2ECC9A]">
                  {h.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#2B2D8E] dark:text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Category Bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-[#0f1130]/95 backdrop-blur-md border-b border-gray-200 dark:border-white/10 shadow-sm transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            ref={navRef}
            aria-label="ClinoX categories"
            className="flex items-center gap-2 py-3 overflow-x-auto"
          >
            {stickyItems.map((item) => {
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

      {/* 10 Metal Urban Furniture Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-3xl mb-10">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Complete Urban Infrastructure Lineup
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2D8E] dark:text-white mt-2 mb-3">
            Metal urban furniture categories
          </h2>
          <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
            Custom-fabricated across Mild Steel, SS 304/316, Aluminum, and Metal–WPC/NFC hybrids
            for commercial, real estate, hospitality, and municipal developments.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {clinox.categories.map((cat) => {
            const quoteUrl = href(
              `/contact?topic=clinox&item=${encodeURIComponent(cat.name)}`
            )
            return (
              <article
                key={cat.id}
                id={cat.id}
                className="scroll-mt-36 md:scroll-mt-40 group flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161942] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1a1b4b]">
                  <ProKitchenImage
                    src={cat.image.src}
                    alt={cat.image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b]/85 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-5 inline-flex items-center gap-2 rounded-full border border-[#2ECC9A]/50 bg-[#1a1b4b]/90 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#2ECC9A] uppercase backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC9A]" aria-hidden="true" />
                    {cat.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 gap-5">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#2B2D8E] dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-gray-600 dark:text-slate-300">
                      {cat.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-gray-700 dark:text-slate-200">
                      {cat.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#117A5A] dark:text-[#2ECC9A]"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-6 grid gap-4 border-t border-gray-100 dark:border-white/10 pt-5 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[11px] font-semibold tracking-wider text-gray-500 dark:text-slate-400 uppercase">
                          Materials
                        </dt>
                        <dd className="mt-1 leading-relaxed font-medium text-[#2B2D8E] dark:text-slate-200">
                          {cat.materials}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] font-semibold tracking-wider text-gray-500 dark:text-slate-400 uppercase">
                          Applications
                        </dt>
                        <dd className="mt-1 leading-relaxed font-medium text-[#2B2D8E] dark:text-slate-200">
                          {cat.applications}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-white/10 gap-2">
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
      </section>

      {/* Materials & Customization Section */}
      <section
        id="materials-customization"
        className="scroll-mt-36 md:scroll-mt-40 bg-[#f8f9ff] dark:bg-[#111336] border-t border-gray-200 dark:border-white/10 py-14 md:py-20 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left: Materials Table */}
            <div className="lg:col-span-7">
              <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
                Climate-Tested Engineering
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2">
                Materials &amp; performance comparison
              </h2>
              <p className="mt-2 text-gray-600 dark:text-slate-300">
                {clinox.climateTableSubtitle}
              </p>

              <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/15 shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-[#2B2D8E] text-white">
                      <th className="px-4 py-3.5 font-semibold">Material</th>
                      <th className="px-4 py-3.5 font-semibold">Lifespan</th>
                      <th className="px-4 py-3.5 font-semibold">Maintenance</th>
                      <th className="px-4 py-3.5 font-semibold">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clinox.materials.map((m, i) => (
                      <tr
                        key={m.material}
                        className={
                          i % 2 === 0
                            ? "bg-white dark:bg-[#161942]"
                            : "bg-[#f8f9ff] dark:bg-[#111336]"
                        }
                      >
                        <td className="px-4 py-3.5 font-semibold text-[#2B2D8E] dark:text-white border-b border-gray-100 dark:border-white/10">
                          {m.material}
                        </td>
                        <td className="px-4 py-3.5 text-gray-700 dark:text-slate-200 border-b border-gray-100 dark:border-white/10">
                          {m.lifespan}
                        </td>
                        <td className="px-4 py-3.5 text-gray-700 dark:text-slate-200 border-b border-gray-100 dark:border-white/10">
                          {m.maintenance}
                        </td>
                        <td className="px-4 py-3.5 text-gray-700 dark:text-slate-200 border-b border-gray-100 dark:border-white/10">
                          {m.bestFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Customization Options & Sectors */}
            <div className="lg:col-span-5">
              <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
                Custom Fabrication
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2">
                Customization options
              </h2>

              <div className="mt-6 space-y-3">
                {clinox.customizationOptions.map((opt, idx) => {
                  const Icon = CUSTOMIZATION_ICONS[idx % CUSTOMIZATION_ICONS.length]
                  return (
                    <div
                      key={opt.title}
                      className="flex gap-3.5 rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161942] p-4 shadow-xs"
                    >
                      <span className="w-10 h-10 shrink-0 rounded-lg bg-[#2B2D8E]/10 dark:bg-[#2ECC9A]/20 text-[#2B2D8E] dark:text-[#2ECC9A] flex items-center justify-center">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#2B2D8E] dark:text-white">
                          {opt.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-gray-600 dark:text-slate-300">
                          {opt.detail}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161942] p-5 shadow-xs">
                <h3 className="text-base font-bold text-[#2B2D8E] dark:text-white">
                  Sectors we supply
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {clinox.sectors.map((sec) => (
                    <li
                      key={sec}
                      className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-200"
                    >
                      <span
                        className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#2ECC9A]"
                        aria-hidden="true"
                      />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <div className="max-w-2xl mb-6">
              <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
                Common Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2">
                ClinoX FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {clinox.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161942] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#2B2D8E] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#117A5A] dark:text-[#2ECC9A] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-gray-600 dark:text-slate-300 leading-relaxed border-t border-gray-100 dark:border-white/10 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Closing CTA Band */}
          <div className="bg-[#2B2D8E] text-white rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Specifying metal urban furniture for a project?
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              Send us your product categories, approximate quantities, material preferences, and
              site drawings, and we will return a tailored ClinoX specification and quotation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href={href("/contact?topic=clinox")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#2B2D8E] hover:bg-[#f8f9ff] font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B2D8E]"
              >
                <span>Request a ClinoX quote</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <RegionCallButton
                showNumber
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B2D8E]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
