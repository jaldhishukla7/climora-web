"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

interface ThemeToggleProps {
  onDarkHero?: boolean
  showLabel?: boolean
}

export function ThemeToggle({ onDarkHero = false, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"
  const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={nextLabel}
      aria-pressed={isDark}
      title={nextLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC9A] ${
        showLabel ? "px-3.5 py-2 text-xs font-semibold w-full border" : "w-9 h-9 border"
      } ${
        onDarkHero
          ? "bg-white/10 hover:bg-white/20 text-white border-white/25"
          : "bg-[#f8f9ff] hover:bg-gray-100 text-[#2B2D8E] border-gray-200 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/20"
      }`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#2ECC9A] shrink-0" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  )
}
