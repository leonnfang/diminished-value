import { Navigate } from "react-router-dom"
import type { ReactNode } from "react"
import { useClaim } from "../claim-context"

type Need = "other" | "choose" | "settle" | "appraisal" | "file" | "next" | "done"

export function Gate({ need, children }: { need: Need; children: ReactNode }) {
  const { text } = useClaim()

  if (need === "other") {
    if (text.jurisdiction !== "other") return <Navigate to="/path" replace />
    return children
  }

  if (text.jurisdiction === "other") return <Navigate to="/outside-dc" replace />
  if (need === "choose") return children

  if (!text.path) return <Navigate to="/path" replace />

  if (need === "settle" && text.path !== "settlement") {
    return <Navigate to="/path" replace />
  }
  if (need === "file" && text.path !== "file") {
    return <Navigate to="/path" replace />
  }

  return children
}
