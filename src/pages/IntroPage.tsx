import { useNavigate } from "react-router-dom"
import { usePageTitle } from "../use-page-title"

export function IntroPage() {
  usePageTitle("Intro")
  const navigate = useNavigate()

  return (
    <article className="page home">
      <p className="kicker">Intro</p>
      <h1>What you may already have been through</h1>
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
        <h2>How this guide helps</h2>
        <p>
          This is a diminished-value guide for DC courts only. It helps you write
          down the accident, draft a settlement email, look for an appraiser, and,
          if you choose the court path, download draft small-claims papers filled
          in from your answers.
        </p>
        <p>
          If the accident was not in Washington, DC, this guide stops. It does
          not cover other courts.
        </p>
      </div>
      <aside className="disclaimer-callout">
        <p>It is not a law firm.</p>
        <p>
          It does not calculate your loss, file a case, or promise a result.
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
