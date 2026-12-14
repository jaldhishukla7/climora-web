import { Phone } from "lucide-react"
import { company } from "@/lib/site-config"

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
  const text = showNumber ? `Call ${company.phoneDisplay}` : label || "Call Us Now"

  return (
    <a
      href={company.phoneHref}
      aria-label={`${text} — ${company.officeName}`}
      className={className}
    >
      <Phone size={16} aria-hidden="true" />
      <span>{text}</span>
    </a>
  )
}
