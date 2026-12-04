"use client"

import { Phone } from "lucide-react"
import { useRegion } from "@/components/region-provider"

interface RegionCallButtonProps {
  className?: string
  label?: string
  showNumber?: boolean
}

export function RegionCallButton({
  className = "inline-flex items-center gap-2 px-7 py-3.5 bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] focus-visible:ring-offset-2",
  label,
  showNumber = false,
}: RegionCallButtonProps) {
  const { activeRegion } = useRegion()

  if (label && activeRegion.phones.length === 1) {
    return (
      <a
        href={activeRegion.phoneHref}
        aria-label={`${label} — ${activeRegion.officeName}`}
        className={className}
      >
        <Phone size={16} aria-hidden="true" />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <>
      {activeRegion.phones.map((p) => {
        const text =
          showNumber || activeRegion.phones.length > 1
            ? `Call ${p.display}`
            : label || "Call Us Now"
        return (
          <a
            key={p.href}
            href={p.href}
            aria-label={`${text} — ${activeRegion.officeName}`}
            className={className}
          >
            <Phone size={16} aria-hidden="true" />
            <span>{text}</span>
          </a>
        )
      })}
    </>
  )
}
