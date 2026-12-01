import { useState } from "react"
import { useClaim } from "../claim-context"
import { buildFilledForms, downloadPdf } from "../court-drafts"

export function DownloadFormsButton() {
  const { text, files, amount } = useClaim()
  const [error, setError] = useState("")

  async function onClick() {
    setError("")
    try {
      const names = [...files.accident, ...files.repaired, ...files.invoice].map(
        (file) => file.name,
      )
      const bytes = await buildFilledForms(text, amount, names)
      downloadPdf(bytes, "dc-small-claims-filled-forms.pdf")
    } catch {
      setError("The forms could not be created in this browser. Try again.")
    }
  }

  return (
    <>
      <button
        type="button"
        className="button"
        data-testid="download-forms"
        onClick={() => void onClick()}
      >
        Fill-out and download forms.
      </button>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
    </>
  )
}
