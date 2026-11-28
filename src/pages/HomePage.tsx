import { Link } from "react-router-dom"
import { useClaim } from "../claim-context"
import { resumeHref } from "../flow"
import { usePageTitle } from "../use-page-title"

export function HomePage() {
  usePageTitle("DC courts")
  const { text, dirty } = useClaim()
  const href = dirty ? resumeHref(text) : "/intake"

  return (
    <article className="page page-wide home">
      <h1>Start with what happened</h1>
      <div className="copy">
        <p>
          The car was damaged. A body shop repaired it. An insurance company may
          already have paid the repair bill. After that, the car can still be
          worth less than a similar car that was never in an accident. That gap
          is called diminished value.
        </p>
        <p>
          People in this spot are often unsure what to do next. Some want to ask
          the insurance company to pay the remaining loss. Some want to know how
          a case in the District of Columbia courts works, including DC Small
          Claims.
        </p>
        <p>
          This guide helps you write down the accident, draft a settlement
          email, look for an appraiser, and, if you choose the court path,
          download draft small-claims papers filled in from your answers. It is
          only for accidents in Washington, DC.
        </p>
      </div>
      <aside className="disclaimer-callout">
        <p>It is not a law firm.</p>
        <p>
          It does not calculate your loss, file a case, or promise a result. It
          does not cover courts outside the District of Columbia.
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
