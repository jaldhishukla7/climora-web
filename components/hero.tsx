"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown, ArrowRight } from "lucide-react"
import { useRegion } from "@/components/region-provider"

const heroSlides = [
  { src: "/images/hero-hvac.jpg", alt: "Commercial and industrial HVAC systems" },
  { src: "/images/hero-city.jpg", alt: "Modern commercial buildings and urban infrastructure" },
  { src: "/images/hero-wind.jpg", alt: "Clean energy wind turbines" },
  { src: "/images/hero-solar.jpg", alt: "Solar panels clean energy" },
  { src: "/images/hero-forest.jpg", alt: "Green forest with sunlight" },
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { indiaEnabled } = useRegion()

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <section
      id="home"
      className="relative min-h-[680px] h-screen bg-[#1a1b4b] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Carousel with solid fallback background */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.src}
          className={`hero-slide bg-[#1a1b4b] ${index === currentSlide ? "active" : ""}`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark Overlay for WCAG AA text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1b4b]/85 via-[#1a1b4b]/65 to-[#1a1b4b]/90" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 pt-24 pb-20 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance">
            Engineering Cleaner Air for a{" "}
            <span className="text-[#2ECC9A]">Better Tomorrow</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/95 mb-10 max-w-3xl mx-auto leading-relaxed text-pretty">
            Climora Engimech LLC delivers commercial HVAC and ProKitchen equipment solutions
            designed for performance, efficiency, and reliability across industrial and
            commercial environments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#products">
              <Button
                size="lg"
                className="bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold px-8 py-6 text-lg group"
              >
                Explore Solutions
                <ChevronDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#2B2D8E] font-semibold px-8 py-6 text-lg group bg-transparent"
              >
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/90 font-medium">
            {indiaEnabled
              ? "Headquartered in Wayne, New Jersey · Serving projects in the United States and India."
              : "Headquartered in Wayne, New Jersey · Serving projects in the United States."}
          </p>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-14 sm:bottom-18 flex items-center gap-1">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className="min-w-7 min-h-7 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A]"
              aria-label={`Go to slide ${index + 1}`}
            >
              <span
                aria-hidden="true"
                className={`h-2.5 rounded-full transition-all block ${
                  index === currentSlide
                    ? "bg-[#2ECC9A] w-8"
                    : "bg-white/65 hover:bg-white/95 w-2.5"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 animate-bounce" aria-hidden="true">
          <ChevronDown className="text-white/80 h-7 w-7" />
        </div>
      </div>
    </section>
  )
}
