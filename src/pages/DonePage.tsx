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
        <h1>Thanks for using After the Repair</h1>
        <p>
          Below is a summary of the information you have entered thus far. Feel
          free to return to earlier steps and remember to refer to the DC Courts
          website or contact an attorney for further guidance.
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
      {filing ? null : (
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
