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
  { href: "/products/clinox", label: "ClinoX" },
  { href: "/#industries", label: "Industries" },
  { href: "/#sustainability", label: "Sustainability" },
  { href: "/contact", label: "Contact Us" },
]

export function Footer() {
  const { activeRegion, href } = useRegion()

  return (
    <footer className="bg-[#1a1b4b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href={href("/")} className="inline-flex items-center gap-3 mb-5">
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
              {activeRegion.footerAbout}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold mb-5 text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={href(link.href)}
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
                    href={href(product.href)}
                    className="text-white/80 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact Block — current region only */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold mb-5 text-white">Office</h3>
            <div className="space-y-2.5 text-sm">
              <h4 className="font-semibold text-[#2ECC9A]">{activeRegion.label}</h4>
              <div className="flex items-start gap-2.5 text-white/85">
                <MapPin className="h-4 w-4 text-[#2ECC9A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{activeRegion.officeName}</p>
                  {activeRegion.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#2ECC9A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {activeRegion.phones.map((p, idx) => (
                    <a
                      key={p.href}
                      href={p.href}
                      aria-label={`${idx === 0 ? `Phone: ${p.display}` : p.display} — Call ${activeRegion.label} office`}
                      className="text-white/90 hover:text-[#2ECC9A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded"
                    >
                      {idx === 0 ? `Phone: ${p.display}` : p.display}
                    </a>
                  ))}
                </div>
              </div>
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
