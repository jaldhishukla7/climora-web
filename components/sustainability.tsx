"use client"

import Image from "next/image"
import { Leaf, Zap, Cpu } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Energy Efficient Design",
    description:
      "Our systems are engineered to minimize energy consumption while delivering dependable airflow and thermal performance.",
  },
  {
    icon: Leaf,
    title: "Green Technology",
    description:
      "We support lower-GWP refrigerant options where the project allows and durable materials across our installations.",
  },
  {
    icon: Cpu,
    title: "Smart Automation",
    description:
      "Intelligent controls and BMS integration support optimized operation, demand-based airflow, and reduced waste.",
  },
]

export function Sustainability() {
  return (
    <section id="sustainability" className="py-20 md:py-28 bg-[#1a1b4b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div>
            <span className="text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
              Our Commitment
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6 text-balance">
              Engineering a <span className="text-[#2ECC9A]">Sustainable</span> Future
            </h2>
            <p className="text-white/90 text-lg leading-relaxed mb-8">
              At Climora Engimech LLC, efficiency and responsible engineering guide our system
              designs. We help facilities manage indoor air quality and thermal loads while
              supporting lower-energy operation.
            </p>

            {/* Three Pillars */}
            <div className="space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#2ECC9A]/20 flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6 text-[#2ECC9A]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                      <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Image Side with solid fallback background and dark overlay */}
          <div className="relative">
            <div className="relative h-[420px] md:h-[500px] rounded-2xl overflow-hidden bg-[#1a1b4b] border border-white/15 shadow-2xl">
              <Image
                src="/images/sustainability.jpg"
                alt="Sustainable climate engineering and renewable energy infrastructure"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b4b]/90 via-[#1a1b4b]/35 to-[#1a1b4b]/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
