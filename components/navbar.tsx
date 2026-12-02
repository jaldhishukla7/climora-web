"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { useRegion } from "@/components/region-provider"
import { company, navLinks } from "@/lib/site-config"

interface NavbarProps {
  solid?: boolean
}

export function Navbar({ solid = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { region, setRegion, activeRegion, indiaEnabled } = useRegion()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const useSolidNav = solid || isScrolled
  const isProKitchenActive = pathname === "/products/climora-prokitchen"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300">
      {/* Top Contact & Region Bar */}
      <div
        className={`bg-[#1a1b4b] text-white border-b border-white/10 transition-all duration-300 ${isScrolled ? "h-0 py-0 opacity-0 overflow-hidden border-b-0" : "min-h-10 py-1.5 opacity-100"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Active Region Identity (US Verbatim on desktop) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white/95">
            {activeRegion.id === "us" ? (
              <>
                <span className="font-semibold text-white">Climora Engimech LLC</span>
                <span className="hidden lg:inline text-white/90">
                  155 Willowbrook Blvd, Ste 110 #8935 Wayne, NJ 07470
                </span>
                <span className="lg:hidden text-white/90">Wayne, NJ</span>
                <a
                  href={activeRegion.phoneHref}
                  aria-label={`Phone: ${activeRegion.phoneDisplay} — Call ${activeRegion.officeName}`}
                  className="inline-flex items-center gap-1.5 text-[#2ECC9A] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded px-1"
                >
                  <Phone size={12} aria-hidden="true" />
                  <span>Phone: +1 224 806 7241</span>
                </a>
              </>
            ) : (
              <>
                <span className="font-semibold text-white">{activeRegion.officeName}</span>
                <span className="hidden lg:inline text-white/90">
                  {activeRegion.addressLines.join(", ")}
                </span>
                <span className="lg:hidden text-white/90">{activeRegion.cityLabel}</span>
                <a
                  href={activeRegion.phoneHref}
                  aria-label={`Phone: ${activeRegion.phoneDisplay} — Call ${activeRegion.officeName}`}
                  className="inline-flex items-center gap-1.5 text-[#2ECC9A] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded px-1"
                >
                  <Phone size={12} aria-hidden="true" />
                  <span>Phone: {activeRegion.phoneDisplay}</span>
                </a>
              </>
            )}
          </div>

          {/* Region Switcher */}
          {indiaEnabled && (
            <div
              role="group"
              aria-label="Region selector"
              className="flex items-center gap-1 bg-white/10 rounded-full p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setRegion("us")}
                aria-pressed={region === "us"}
                aria-label="Switch region to United States"
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] ${region === "us"
                    ? "bg-[#2ECC9A] text-[#1a1b4b] font-semibold"
                    : "text-white/90 hover:text-white"
                  }`}
              >
                {company.regions.us.flag} United States
              </button>
              <button
                type="button"
                onClick={() => setRegion("india")}
                aria-pressed={region === "india"}
                aria-label="Switch region to India"
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] ${region === "india"
                    ? "bg-[#2ECC9A] text-[#1a1b4b] font-semibold"
                    : "text-white/90 hover:text-white"
                  }`}
              >
                {company.regions.india.flag} India
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Main navigation"
        className={`w-full transition-all duration-300 ${useSolidNav
            ? "bg-white/95 dark:bg-[#0f1130]/95 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-white/10"
            : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded-lg"
            >
              <Image
                src={company.logoPath}
                alt="Climora Engimech LLC Logo"
                width={44}
                height={44}
                className="rounded-full bg-white p-0.5"
                priority
              />
              <span
                className={`text-xl font-bold transition-colors ${useSolidNav ? "text-[#2B2D8E] dark:text-white" : "text-white"
                  }`}
              >
                {company.brandName}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/products/climora-prokitchen" && isProKitchenActive
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] rounded px-1 py-0.5 ${useSolidNav
                        ? isActive
                          ? "text-[#117A5A] dark:text-[#2ECC9A] font-semibold"
                          : "text-[#2B2D8E] dark:text-white/90 hover:text-[#117A5A] dark:hover:text-[#2ECC9A]"
                        : isActive
                          ? "text-[#2ECC9A] font-semibold"
                          : "text-white hover:text-[#2ECC9A]"
                      }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] leading-none font-bold uppercase tracking-wide rounded-full bg-[#2ECC9A] text-[#1a1b4b]">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Theme Toggle + Contact CTA */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle onDarkHero={!useSolidNav} />
              <Link href="/contact">
                <Button className="bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-semibold px-6 focus-visible:ring-2 focus-visible:ring-[#2B2D8E]">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle onDarkHero={!useSolidNav} />
              <button
                type="button"
                className="p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className={useSolidNav ? "text-[#2B2D8E] dark:text-white" : "text-white"} size={24} />
                ) : (
                  <Menu className={useSolidNav ? "text-[#2B2D8E] dark:text-white" : "text-white"} size={24} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-[#161942] rounded-xl shadow-xl border border-gray-100 dark:border-white/15 mt-1 mb-3 p-4 animate-scale-in">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between text-[#2B2D8E] dark:text-white font-medium hover:text-[#117A5A] dark:hover:text-[#2ECC9A] py-1.5 px-2 rounded-lg hover:bg-[#f8f9ff] dark:hover:bg-white/10 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-full bg-[#2ECC9A] text-[#1a1b4b]">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                ))}

                {indiaEnabled && (
                  <div className="pt-3 mt-1 border-t border-gray-100 dark:border-white/15">
                    <p className="text-xs font-semibold text-gray-600 dark:text-slate-300 uppercase tracking-wider mb-2 px-2">
                      Region
                    </p>
                    <div
                      role="group"
                      aria-label="Mobile region selector"
                      className="grid grid-cols-2 gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => setRegion("us")}
                        aria-pressed={region === "us"}
                        aria-label="Switch region to United States"
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${region === "us"
                            ? "bg-[#2B2D8E] text-white border-[#2B2D8E] dark:bg-[#2ECC9A] dark:text-[#1a1b4b] dark:border-[#2ECC9A]"
                            : "bg-[#f8f9ff] dark:bg-white/10 text-[#2B2D8E] dark:text-white border-gray-200 dark:border-white/15"
                          }`}
                      >
                        {company.regions.us.flag} United States
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegion("india")}
                        aria-pressed={region === "india"}
                        aria-label="Switch region to India"
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${region === "india"
                            ? "bg-[#2B2D8E] text-white border-[#2B2D8E] dark:bg-[#2ECC9A] dark:text-[#1a1b4b] dark:border-[#2ECC9A]"
                            : "bg-[#f8f9ff] dark:bg-white/10 text-[#2B2D8E] dark:text-white border-gray-200 dark:border-white/15"
                          }`}
                      >
                        {company.regions.india.flag} India
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-gray-100 dark:border-white/15 flex flex-col gap-2">
                  <ThemeToggle showLabel />
                  <a
                    href={activeRegion.phoneHref}
                    aria-label={`Call ${activeRegion.phoneDisplay} — ${activeRegion.officeName}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg border border-[#2B2D8E]/20 dark:border-white/20 text-[#2B2D8E] dark:text-white font-semibold text-sm hover:bg-[#f8f9ff] dark:hover:bg-white/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>Call {activeRegion.phoneDisplay}</span>
                  </a>
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-semibold">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
