import { Link } from "react-router-dom"
import { useClaim } from "../claim-context"
import { resumeHref } from "../flow"
import { usePageTitle } from "../use-page-title"

export function HomePage() {
  usePageTitle("DC courts")
  const { text, dirty } = useClaim()
  const href = dirty ? resumeHref(text) : "/intake"

  return (
    <article className="page page-wide">
      <p className="kicker">Diminished value · DC courts only</p>
      <h1>A diminished-value guide for DC courts only</h1>
      <p className="lede">
        After a repair, a car can be worth less than a similar car that was never
        in an accident. This guide is only for that kind of loss when the
        accident was in Washington, DC. It walks you toward a settlement email
        or the DC Courts small-claims path.
      </p>
      <p>
        It is not a law firm. It does not calculate your loss, file a case, or
        promise a result. It does not cover courts outside the District of
        Columbia.
      </p>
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
          <span>A map on the page searches for appraisers near you.</span>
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
