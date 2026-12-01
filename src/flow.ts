import type { ClaimPath, TextDraft } from "./types"

export function stepsFor(path: ClaimPath): { href: string; label: string }[] {
  const head = [
    { href: "/intro", label: "Intro" },
    { href: "/intake", label: "Start" },
    { href: "/path", label: "Path" },
  ]
  const tail = [
    { href: "/next", label: "Finalizing" },
    { href: "/done", label: "Done" },
  ]
  if (path === "file") {
    return [
      ...head,
      { href: "/appraisal", label: "Appraisal" },
      { href: "/file", label: "File" },
      ...tail,
    ]
  }
  return [
    ...head,
    { href: "/settlement", label: "Settle" },
    { href: "/appraisal", label: "Appraisal" },
    ...tail,
  ]
}

export function resumeHref(text: TextDraft): string {
  if (text.jurisdiction === "other") return "/outside-dc"
  if (text.path === "settlement") return "/settlement"
  if (text.path === "file") return "/file"
  return "/intro"
}
