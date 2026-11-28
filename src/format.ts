export function parseAmount(raw: string): number | null {
  const cleaned = raw.trim().replace(/[$,]/g, "")
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null
  const value = Number(cleaned)
  if (!Number.isFinite(value) || value <= 0 || value > 1_000_000) return null
  return value
}

export function formatMoney(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" })
}

export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return ""
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return ""
  }
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function formatBytes(size: number): string {
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

export function zipCode(value: string): string {
  return value.trim().match(/^(\d{5})(?:-\d{4})?$/)?.[1] ?? ""
}

export function savedZip(text: { appraiserCity: string; ownerZip: string }): string {
  return zipCode(text.appraiserCity) || zipCode(text.ownerZip)
}

export function appraiserQuery(zip: string): string {
  return `appraiser near ${zip}`
}

/** Google Maps search URL. No API key. */
export function appraiserMapsUrl(zip: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(appraiserQuery(zip))}`
}

/** Embedded search for appraisers around a ZIP code. No API key. */
export function appraiserEmbedUrl(zip: string, lat: string, lon: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(appraiserQuery(zip))}&ll=${lat},${lon}&z=13&output=embed`
}

export function todayIso(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${now.getFullYear()}-${month}-${day}`
}
