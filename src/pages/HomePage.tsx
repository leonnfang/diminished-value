import { Link } from "react-router-dom"
import { useClaim } from "../claim-context"
import { resumeHref } from "../flow"
import { usePageTitle } from "../use-page-title"

export function HomePage() {
  usePageTitle("DC courts")
  const { text, dirty } = useClaim()
  const href = dirty ? resumeHref(text) : "/intro"

  return (
    <article className="page page-wide home">
      <h1>After the Repair</h1>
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
      <ol className="steps-preview">
        <li>
          <strong>Tell the story</strong>
          <span>Add whatever you have. Every field can wait until a later step.</span>
        </li>
        <li>
          <strong>Pick a path</strong>
          <span>Draft a settlement email, or prepare DC small-claims papers.</span>
        </li>
        <li>
          <strong>Look for an appraiser</strong>
          <span>A map searches for appraisers in the city or ZIP code you enter.</span>
        </li>
        <li>
          <strong>Finish</strong>
          <span>A last page confirms the guide is complete.</span>
        </li>
      </ol>
      <div className="actions">
        <Link className="button" to={href} data-testid="start-guide">
          {dirty ? "Continue the guide" : "Start the guide"}
        </Link>
      </div>
    </article>
  )
}
