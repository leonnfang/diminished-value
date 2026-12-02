import { useNavigate } from "react-router-dom"
import { usePageTitle } from "../use-page-title"

export function IntroPage() {
  usePageTitle("Intro")
  const navigate = useNavigate()

  return (
    <article className="page home">
      <p className="kicker">Intro</p>
      <h1>Tell us what happened</h1>
      <div className="copy">
        <p>Your car was damaged.</p>
        <p>
          After that, your car can still be worth less than a similar car that
          was never in an accident.
        </p>
        <p>This gap is called diminished value.</p>
        <p>
          After the Repair is a guide to help you organize information about the
          accident, draft a settlement email, look for an appraiser, and—if
          necessary—download draft small-claims papers from your submissions.
          Currently, After the Repair only serves claims based in Washington, DC.
        </p>
      </div>
      <aside className="disclaimer-callout">
        <p>
          After the Repair does not provide legal advice. Consult an attorney if
          you have additional questions about your claim or want to confirm the
          output provided here.
        </p>
      </aside>
      <div className="actions">
        <button type="button" className="button button-secondary" onClick={() => navigate("/")}>
          Back
        </button>
        <button
          type="button"
          className="button"
          data-testid="intro-continue"
          onClick={() => navigate("/intake")}
        >
          Continue
        </button>
      </div>
    </article>
  )
}
