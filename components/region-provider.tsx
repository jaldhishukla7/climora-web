"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { company, type RegionConfig, type RegionKey } from "@/lib/site-config"

const STORAGE_KEY = "climora-region"

interface RegionContextValue {
  region: RegionKey
  setRegion: (next: RegionKey) => void
  activeRegion: RegionConfig
  indiaEnabled: boolean
  isReady: boolean
}

const RegionContext = createContext<RegionContextValue>({
  region: "us",
  setRegion: () => {},
  activeRegion: company.regions.us,
  indiaEnabled: company.regions.india.enabled,
  isReady: false,
})

function detectDefaultRegion(): RegionKey {
  if (!company.regions.india.enabled) {
    return "us"
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "us" || saved === "india") {
      return saved
    }
  } catch {
    // localStorage may be unavailable in restricted environments
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
      return "india"
    }
  } catch {
    // Ignore Intl errors
  }

  try {
    const lang = (navigator.language || "").toLowerCase()
    if (lang === "en-in" || lang === "hi" || lang.startsWith("hi-")) {
      return "india"
    }
  } catch {
    // Ignore navigator errors
  }

  return "us"
}

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const indiaEnabled = company.regions.india.enabled
  const [region, setRegionState] = useState<RegionKey>("us")
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setRegionState(detectDefaultRegion())
    setIsReady(true)
  }, [])

  const setRegion = (next: RegionKey) => {
    const resolved: RegionKey = indiaEnabled ? next : "us"
    setRegionState(resolved)
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved)
    } catch {
      // Ignore storage failures
    }
  }

  const value = useMemo<RegionContextValue>(() => {
    const activeRegion =
      region === "india" && indiaEnabled ? company.regions.india : company.regions.us
    return {
      region: activeRegion.id,
      setRegion,
      activeRegion,
      indiaEnabled,
      isReady,
    }
  }, [region, indiaEnabled, isReady])

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>
}

export function useRegion() {
  return useContext(RegionContext)
}
