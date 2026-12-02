"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone } from "lucide-react"
import { useRegion } from "@/components/region-provider"
import { company, footerProductLinks } from "@/lib/site-config"

const quickLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About Us" },
  { href: "/#products", label: "Products" },
  { href: "/products/climora-prokitchen", label: "ProKitchen" },
  { href: "/#industries", label: "Industries" },
  { href: "/#sustainability", label: "Sustainability" },
  { href: "/contact", label: "Contact Us" },
]

export function Footer() {
  const { indiaEnabled } = useRegion()

  return (
    <footer className="bg-[#1a1b4b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <Image
                src={company.logoPath}
                alt="Climora Engimech LLC Logo"
                width={48}
                height={48}
                className="rounded-full bg-white p-1"
              />
              <div>
                <span className="text-2xl font-bold block leading-none">{company.brandName}</span>
                <span className="text-xs text-white/80">{company.legalName}</span>
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              {indiaEnabled ? company.footerAboutDual : company.footerAboutUsOnly}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold mb-5 text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold mb-5 text-white">Our Products</h3>
            <ul className="space-y-2.5 text-sm">
              {footerProductLinks.map((product) => (
                <li key={product.href}>
                  <Link
                    href={product.href}
                    className="text-white/80 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Contact Block (US first, side by side with India on desktop, stacked on mobile) */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold mb-5 text-white">Offices</h3>
            <div className={`grid gap-6 ${indiaEnabled ? "sm:grid-cols-2" : "grid-cols-1"}`}>
              {/* United States (VERBATIM) */}
              <div className="space-y-2.5 text-sm">
                <h4 className="font-semibold text-[#2ECC9A]">United States</h4>
                <div className="flex items-start gap-2.5 text-white/85">
                  <MapPin className="h-4 w-4 text-[#2ECC9A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Climora Engimech LLC</p>
                    <p>155 Willowbrook Blvd, Ste 110 #8935</p>
                    <p>Wayne, NJ 07470</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#2ECC9A] shrink-0" aria-hidden="true" />
                  <a
                    href={company.regions.us.phoneHref}
                    aria-label="Phone: +1 224 806 7241 — Call United States office"
                    className="text-white/90 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                  >
                    Phone: +1 224 806 7241
                  </a>
                </div>
              </div>

              {/* India */}
              {indiaEnabled && (
                <div className="space-y-2.5 text-sm">
                  <h4 className="font-semibold text-[#2ECC9A]">India</h4>
                  <div className="flex items-start gap-2.5 text-white/85">
                    <MapPin className="h-4 w-4 text-[#2ECC9A] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-white">{company.regions.india.officeName}</p>
                      {company.regions.india.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#2ECC9A] shrink-0" aria-hidden="true" />
                    <a
                      href={company.regions.india.phoneHref}
                      aria-label={`Phone: ${company.regions.india.phoneDisplay} — Call India office`}
                      className="text-white/90 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                    >
                      Phone: {company.regions.india.phoneDisplay}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/80 text-sm">{company.copyright}</p>
          <p className="text-white/75 text-xs">Every product is quoted on request.</p>
        </div>
      </div>
    </footer>
  )
}
