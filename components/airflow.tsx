"use client"

import { useRegion } from "@/components/region-provider"
import type { RegionKey } from "@/lib/site-config"

const CFM_TO_M3H = 1.699

/**
 * Round to sensible numbers: nearest 10 below 10,000, nearest 100 at or above 10,000.
 */
export function roundSensibleAirflow(value: number): number {
  if (Math.abs(value) < 10000) {
    return Math.round(value / 10) * 10
  }
  return Math.round(value / 100) * 100
}

export function cfmToM3h(cfm: number): number {
  return roundSensibleAirflow(cfm * CFM_TO_M3H)
}

export function m3hToCfm(m3h: number): number {
  return roundSensibleAirflow(m3h / CFM_TO_M3H)
}

export interface AirflowProps {
  cfm?: number | [number, number]
  m3h?: number | [number, number]
  regionOverride?: RegionKey
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US")
}

export function formatAirflowText({
  cfm,
  m3h,
  region = "us",
}: {
  cfm?: number | [number, number]
  m3h?: number | [number, number]
  region?: RegionKey
}): string {
  let cfmLabel = ""
  let m3hLabel = ""

  if (cfm !== undefined) {
    if (Array.isArray(cfm)) {
      const [minCfm, maxCfm] = cfm
      cfmLabel = `${formatNumber(minCfm)} – ${formatNumber(maxCfm)} CFM`
      m3hLabel = `${formatNumber(cfmToM3h(minCfm))} – ${formatNumber(cfmToM3h(maxCfm))} m³/h`
    } else {
      cfmLabel = `${formatNumber(cfm)} CFM`
      m3hLabel = `${formatNumber(cfmToM3h(cfm))} m³/h`
    }
  } else if (m3h !== undefined) {
    if (Array.isArray(m3h)) {
      const [minM3h, maxM3h] = m3h
      m3hLabel = `${formatNumber(minM3h)} – ${formatNumber(maxM3h)} m³/h`
      cfmLabel = `${formatNumber(m3hToCfm(minM3h))} – ${formatNumber(m3hToCfm(maxM3h))} CFM`
    } else {
      m3hLabel = `${formatNumber(m3h)} m³/h`
      cfmLabel = `${formatNumber(m3hToCfm(m3h))} CFM`
    }
  } else {
    return ""
  }

  return region === "india" ? `${m3hLabel} (${cfmLabel})` : `${cfmLabel} (${m3hLabel})`
}

export function Airflow({ cfm, m3h, regionOverride }: AirflowProps) {
  const { region } = useRegion()
  const active = regionOverride ?? region
  return <span>{formatAirflowText({ cfm, m3h, region: active })}</span>
}
