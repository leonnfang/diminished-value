import { useEffect } from "react"

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title =
      title === "DC courts" ? "After the Repair · DC courts" : `${title} · DC courts`
  }, [title])
}
