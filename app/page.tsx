"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { detectDefaultRegionSlug } from "@/components/region-provider"

/**
 * Entry page for the bare domain ("/").
 *
 * On Netlify, netlify.toml redirects "/" by visitor country at the CDN before
 * this page is ever served. This page is the fallback (local dev, or if the
 * geo redirect is bypassed): it picks a region from the saved choice,
 * timezone or browser language, then replaces the URL with /us or /in.
 */
export default function RootRedirect() {
  const router = useRouter()

  useEffect(() => {
    const slug = detectDefaultRegionSlug()
    router.replace(`/${slug}${window.location.hash}`)
  }, [router])

  return (
    <main className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0b0d26]">
      <p className="text-[#2B2D8E] dark:text-white font-medium">Loading Climora…</p>
    </main>
  )
}
