"use client"

import { Wrench, Zap, GitBranch, Settings, ShieldCheck, Cpu } from "lucide-react"

const features = [
  {
    icon: Wrench,
    title: "Custom Engineering",
    description:
      "Every solution is specified to your project requirements, ensuring proper sizing and fit for your facility.",
  },
  {
    icon: Zap,
    title: "Energy Efficient",
    description:
      "Our systems are designed to reduce power draw while delivering dependable airflow and climate control.",
  },
  {
    icon: GitBranch,
    title: "End-to-End Execution",
    description:
      "From submittal engineering and kitchen layout planning to equipment delivery, we coordinate every stage.",
  },
  {
    icon: Settings,
    title: "Service Support",
    description:
      "Ongoing service guidance and spare-parts support help keep your installed equipment running smoothly.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Checked Builds",
    description:
      "Every unit undergoes factory inspection before dispatch to verify build quality and project specifications.",
  },
  {
    icon: Cpu,
    title: "Smart Systems",
    description:
      "Integration of BMS-compatible controls supports real-time monitoring, scheduling, and automated operation.",
  },
]

export function WhyClimora() {
  return (
    <section className="py-20 md:py-28 bg-white dark:bg-[#0b0d26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#117A5A] dark:text-[#2ECC9A] font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B2D8E] dark:text-white mt-3 mb-5 text-balance">
            The Climora Advantage
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-lg max-w-3xl mx-auto text-pretty">
            When you partner with Climora Engimech LLC, you get project-specific submittals,
            coordinated HVAC and kitchen packages, and responsive engineering support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative p-8 rounded-2xl bg-[#f8f9ff] dark:bg-[#161942] hover:bg-white dark:hover:bg-[#1d2154] hover:shadow-xl transition-all duration-300 border border-[#2B2D8E]/10 dark:border-white/10 hover:border-[#2ECC9A]/40"
              >
                <div className="w-14 h-14 rounded-xl bg-[#2B2D8E]/10 dark:bg-[#2ECC9A]/20 flex items-center justify-center mb-6">
                  <Icon className="h-7 w-7 text-[#2B2D8E] dark:text-[#2ECC9A]" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#2B2D8E] dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
