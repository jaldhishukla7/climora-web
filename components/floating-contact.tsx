"use client"

import { Phone, MessageCircle } from "lucide-react"
import { useRegion } from "@/components/region-provider"

export function FloatingContact() {
  const { activeRegion } = useRegion()

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {activeRegion.whatsappEnabled && (
        <a
          href={`https://wa.me/${activeRegion.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp — Message ${activeRegion.officeName}`}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#111b21] font-bold text-sm shadow-xl border-2 border-white dark:border-[#0b0d26] hover:scale-105 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}

      {activeRegion.phones.map((p, idx) => (
        <a
          key={p.href}
          href={p.href}
          aria-label={`Call ${p.display} — ${activeRegion.officeName}`}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#2ECC9A] hover:bg-[#25b889] text-[#1a1b4b] font-bold text-sm shadow-xl border-2 border-white dark:border-[#0b0d26] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D8E] focus-visible:ring-offset-2"
        >
          <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{`Call ${p.display}`}</span>
          <span className="sm:hidden">
            {activeRegion.phones.length > 1 ? `Call ${idx + 1}` : "Call"}
          </span>
        </a>
      ))}
    </div>
  )
}
