"use client"

import { createContext, useContext, useMemo } from "react"
import {
  company,
  getRegionBySlug,
  withRegion,
  type RegionConfig,
  type RegionKey,
  type RegionSlug,
} from "@/lib/site-config"

export const REGION_STORAGE_KEY = "climora-region"

interface RegionContextValue {
  /** "us" | "india" */
  region: RegionKey
  /** URL segment: "us" | "in" */
  slug: RegionSlug
  activeRegion: RegionConfig
  /** Prefix a region-neutral path with the current region: href("/contact") -> "/in/contact" */
  href: (path: string) => string
}

const RegionContext = createContext<RegionContextValue>({
  region: "us",
  slug: "us",
  activeRegion: company.regions.us,
  href: (path) => withRegion(path, "us"),
})

/**
 * Region now comes from the URL (/us/... or /in/...), passed down by app/[region]/layout.tsx.
 * No client-side detection here — that only happens once, on the bare "/" entry page.
 */
export function RegionProvider({
  slug,
  children,
}: {
  slug: RegionSlug
  children: React.ReactNode
}) {
  const value = useMemo<RegionContextValue>(() => {
    const activeRegion = getRegionBySlug(slug) ?? company.regions.us
    return {
      region: activeRegion.id,
      slug: activeRegion.slug,
      activeRegion,
      href: (path: string) => withRegion(path, activeRegion.slug),
    }
  }, [slug])

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>
}

export function useRegion() {
  return useContext(RegionContext)
}

/**
 * Best-guess region for a visitor landing on "/" without a region in the URL.
 * Order: saved choice -> timezone -> browser language -> US.
 */
export function detectDefaultRegionSlug(): RegionSlug {
  try {
    const saved = window.localStorage.getItem(REGION_STORAGE_KEY)
    if (saved === "us" || saved === "in") return saved
  } catch {
    // localStorage may be unavailable in restricted environments
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "in"
  } catch {
    // Ignore Intl errors
  }

  try {
    const lang = (navigator.language || "").toLowerCase()
    if (lang === "en-in" || lang === "hi" || lang.startsWith("hi-")) return "in"
  } catch {
    // Ignore navigator errors
  }

  return "us"
}

/** Remember the visitor's explicit region choice (used by the region switcher). */
export function rememberRegion(slug: RegionSlug) {
  try {
    window.localStorage.setItem(REGION_STORAGE_KEY, slug)
  } catch {
    // Ignore storage failures
  }
}
