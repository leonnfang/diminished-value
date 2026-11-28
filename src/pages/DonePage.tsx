import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { DownloadFormsButton } from "../components/DownloadFormsButton"
import { formatMoney } from "../format"
import { usePageTitle } from "../use-page-title"

export function DonePage() {
  usePageTitle("Complete")
  const navigate = useNavigate()
  const { text, files, amount, reset } = useClaim()
  const filing = text.path === "file"

  return (
    <article className="page">
      <p className="kicker">Done · DC courts only</p>
      <div className="complete-banner">
        <p className="pill">Complete</p>
        <h1>You have finished this guide</h1>
        <p>
          There are no more steps on this website. Nothing was filed with DC
          Courts, and no email was sent. The list below is a review of what is
          in this tab.
        </p>
      </div>
      <dl className="review" data-testid="done-review">
        <div>
          <dt>Path</dt>
          <dd>{filing ? "DC small-claims papers" : "Settlement email"}</dd>
        </div>
        <div>
          <dt>Name</dt>
          <dd>{text.ownerName.trim() || "Not entered"}</dd>
        </div>
        <div>
          <dt>Vehicle</dt>
          <dd>{text.vehicle.trim() || "Not entered"}</dd>
        </div>
        <div>
          <dt>Insurance company</dt>
          <dd>{text.insurer.trim() || "Not entered"}</dd>
        </div>
        <div>
          <dt>Defendant on the draft</dt>
          <dd>{text.defendantName.trim() || text.insurer.trim() || "Not entered"}</dd>
        </div>
        <div>
          <dt>Amount you typed</dt>
          <dd>{amount === null ? "Not entered" : formatMoney(amount)}</dd>
        </div>
        <div>
          <dt>Files in this tab</dt>
          <dd>
            {files.accident.length} accident photo
            {files.accident.length === 1 ? "" : "s"}, {files.repaired.length}{" "}
            after-repair photo{files.repaired.length === 1 ? "" : "s"},{" "}
            {files.invoice.length} invoice file
            {files.invoice.length === 1 ? "" : "s"}
          </dd>
        </div>
      </dl>
      {filing ? <DownloadFormsButton /> : null}
      {filing ? (
        <p>
          Outside this website, a practical sequence is to file in DC Small
          Claims if that is the right branch, serve the insurer, and bring the
          appraisal, photos, and invoice. Use the official court forms. The PDFs
          from the filing step are drafts.
        </p>
      ) : (
        <p>
          Outside this website, the practical sequence is to copy the settlement
          email, send it yourself, and attach your photos and invoice. An
          appraisal is recommended if you want to prove the dollar amount.
        </p>
      )}
      <div className="actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => navigate("/next")}
        >
          Back to the next step
        </button>
        <button
          type="button"
          className="button"
          onClick={() => {
            reset()
            navigate("/")
          }}
        >
          Start over
        </button>
      </div>
    </article>
  )
}
