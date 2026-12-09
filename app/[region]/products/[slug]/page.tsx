import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ChevronRight, FileText } from "lucide-react"
import { allProducts, getProductBySlug } from "@/lib/products-data"
import {
  REGION_SLUGS,
  company,
  getRegionBySlug,
  regionAlternates,
  withRegion,
} from "@/lib/site-config"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Airflow } from "@/components/airflow"
import { RegionCallButton } from "@/components/region-call-button"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ region: string; slug: string }>
}

function getContactTopicParam(slug: string): string {
  switch (slug) {
    case "air-handling-units":
    case "fresh-air-units":
      return "air-handling"
    case "ventilation-systems":
    case "exhaust-units":
      return "ventilation"
    case "air-washer-units":
    case "evaporative-cooling":
      return "air-washer"
    case "dehumidifiers":
    case "clean-room-systems":
    case "industrial-scrubbers":
      return "dehumidifiers"
    case "biogas-dehumidifier-refrigerated-type":
    case "biogas-dryer-heatless-type":
    case "biogas-dryer-externally-heated-type":
      return "biogas"
    default:
      return "other"
  }
}

export async function generateStaticParams() {
  return REGION_SLUGS.flatMap((region) =>
    allProducts.map((p) => ({ region, slug: p.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region, slug } = await params
  const r = getRegionBySlug(region)
  const product = getProductBySlug(slug)
  if (!r || !product) return {}

  const title = `${product.title} | ${company.legalName}`
  const description = `${product.description} Quoted on request.`
  const alternates = regionAlternates(`/products/${product.slug}`, r.slug)

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title,
      description,
      siteName: company.legalName,
      locale: r.ogLocale,
      images: [
        {
          url: product.image,
          alt: product.title,
        },
      ],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { region, slug } = await params
  const r = getRegionBySlug(region)
  const product = getProductBySlug(slug)
  if (!r || !product) notFound()

  const topicParam = getContactTopicParam(product.slug)
  const quoteHref = withRegion(
    `/contact?topic=${topicParam}&item=${encodeURIComponent(product.title)}`,
    r.slug
  )

  return (
    <div className="min-h-screen bg-white dark:bg-[#0b0d26] font-sans flex flex-col transition-colors">
      <Navbar solid />

      {/* Hero */}
      <section className="relative bg-[#1a1b4b] pt-28 md:pt-32 pb-14 md:pb-16 min-h-[420px] flex items-end overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b] via-[#1a1b4b]/80 to-[#1a1b4b]/55" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-white/80 text-xs mb-4">
            <Link href={withRegion("/", r.slug)} className="hover:text-[#2ECC9A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href={withRegion("/#products", r.slug)} className="hover:text-[#2ECC9A] transition-colors">
              Products
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-white font-medium">{product.title}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
            {product.title}
          </h1>
          <p className="text-[#2ECC9A] text-lg font-medium mb-4">{product.tagline}</p>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-medium">
            Quoted on request.
          </span>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Overview */}
        <section className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2 mb-5">
              {product.overviewHeading}
            </h2>
            <p className="text-gray-700 dark:text-slate-200 leading-relaxed text-base sm:text-lg mb-4">
              {product.longDescription}
            </p>
            <p className="text-sm font-semibold text-[#2B2D8E] dark:text-[#2ECC9A]">
              Quoted on request. Every unit is specified to your project submittal.
            </p>
          </div>

          {/* Key Features */}
          <div className="bg-[#f8f9ff] dark:bg-[#161942] rounded-2xl p-6 sm:p-8 border border-[#2B2D8E]/10 dark:border-white/15">
            <h3 className="text-lg font-bold text-[#2B2D8E] dark:text-white mb-5">Key Features</h3>
            <ul className="space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#117A5A] dark:text-[#2ECC9A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-gray-700 dark:text-slate-200 text-sm leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefits */}
        <section>
          <div className="text-center mb-10">
            <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              Why Choose Climora
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2">
              Key Benefits
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {product.benefits.map((b, i) => (
              <div
                key={b.title}
                className="bg-white dark:bg-[#161942] border border-gray-200 dark:border-white/15 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/25 flex items-center justify-center mb-4">
                  <span className="text-[#1a1b4b] dark:text-[#2ECC9A] font-bold text-sm">{i + 1}</span>
                </div>
                <h3 className="font-bold text-[#2B2D8E] dark:text-white mb-2">{b.title}</h3>
                <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Specifications */}
        <section>
          <div className="text-center mb-10">
            <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              Technical Data
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mt-2">
              Specifications
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/15 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#2B2D8E] text-white">
                  <th className="text-left px-6 py-4 font-semibold w-1/2">Parameter</th>
                  <th className="text-left px-6 py-4 font-semibold w-1/2">Value</th>
                </tr>
              </thead>
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr
                    key={spec.label}
                    className={
                      i % 2 === 0
                        ? "bg-white dark:bg-[#161942]"
                        : "bg-[#f8f9ff] dark:bg-[#111336]"
                    }
                  >
                    <td className="px-6 py-4 text-gray-800 dark:text-white font-medium border-b border-gray-100 dark:border-white/10">
                      {spec.label}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-slate-200 border-b border-gray-100 dark:border-white/10">
                      {spec.airflow ? (
                        <Airflow cfm={spec.airflow.cfm} m3h={spec.airflow.m3h} />
                      ) : (
                        spec.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Applications */}
        <section className="bg-[#2B2D8E] rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-10">
            <span className="text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              Industries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">Applications</h2>
            <p className="text-white/85 mt-2 text-sm">
              {`Where Climora ${product.title} deliver results`}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.applications.map((app) => (
              <div key={app} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-[#2ECC9A] shrink-0" />
                <span className="text-white text-sm font-medium">{app}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-[#f8f9ff] dark:bg-[#161942] rounded-3xl p-10 sm:p-16 border border-[#2B2D8E]/10 dark:border-white/15">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2B2D8E] dark:text-white mb-3">
            Ready to get started?
          </h2>
          <p className="text-gray-700 dark:text-slate-200 mb-3 max-w-xl mx-auto">
            {`Talk to our engineers about your ${product.title.toLowerCase()} requirements. We will specify the right equipment for your facility.`}
          </p>
          <p className="text-sm font-semibold text-[#117A5A] dark:text-[#2ECC9A] mb-8">
            Quoted on request.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={quoteHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2B2D8E] hover:bg-[#4A4CC8] dark:bg-white dark:text-[#1a1b4b] dark:hover:bg-slate-100 text-white font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] focus-visible:ring-offset-2"
            >
              <FileText size={16} aria-hidden="true" />
              <span>Request a Quote</span>
            </Link>
            <RegionCallButton />
          </div>
        </section>
      </main>

      <Footer />
      <FloatingContact />
    </div>
  )
}
