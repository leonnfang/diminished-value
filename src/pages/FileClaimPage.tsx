import { type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { CourtLinkList } from "../components/CourtLinkList"
import { DocumentTray } from "../components/DocumentTray"
import { DownloadFormsButton } from "../components/DownloadFormsButton"
import { EstimateField } from "../components/EstimateField"
import { SMALL_CLAIMS_LIMIT } from "../copy"
import { formatMoney } from "../format"
import { usePageTitle } from "../use-page-title"

export function FileClaimPage() {
  usePageTitle("File a claim")
  const navigate = useNavigate()
  const { text, amount, update } = useClaim()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate("/next")
  }

  return (
    <article className="page">
      <p className="kicker">Filing path</p>
      <h1>Small claims vs. regular civil claims</h1>
      <p className="lede">
        These are two different ways to ask a DC court for money. This page
        describes what the DC Courts website says, in plain language. It is not
        a set of filing instructions for your case.
      </p>

      <section className="stack">
        <div>
          <h2>Small claims</h2>
          <p>
            The DC Courts website describes Small Claims as cases seeking $10,000
            or less. It describes these claims as less formal than other civil
            cases, and that the process is set up so most people do not need a
            lawyer. Businesses filing a small-claims case must have a lawyer.
            Please consult an attorney should you so choose.
          </p>
          <p>
            To begin, you must file a Statement of Claim and an Information Sheet.
            The statement names the parties, says why you believe you are owed
            money, and asks for an amount of $10,000 or less.
          </p>
        </div>
        <div>
          <h2>A regular civil claim</h2>
          <p>
            The DC Courts website describes civil actions as cases for more than
            $10,000, along with some non-monetary cases. These claims are
            typically more formal than small claims. The website also mentions a
            non-jury fast track for some vehicle cases. If your amount is more
            than $10,000, refer to this information on the DC courts website and
            confirm where your case belongs. After the Repair does not walk
            through that process.
          </p>
        </div>
      </section>

      <form className="stack section-gap" onSubmit={onSubmit} noValidate>
        <EstimateField />
        <section>
          <h2>Fill-out and download forms.</h2>
          <p>
            These fields will generate one PDF containing a Statement of Claim and
            a Small Claims Information Sheet filled with the name, addresses,
            vehicle, description, and amount in this tab. Blank lines will remain
            blank. These are drafts for the DC courts forms. They are not the
            official forms, and After the Repair does not file them.
          </p>
          <div className="field-row">
            <div className="field">
              <label htmlFor="ownerPhone">Your phone</label>
              <input
                id="ownerPhone"
                maxLength={40}
                value={text.ownerPhone}
                onChange={(event) => update({ ownerPhone: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="ownerEmail">Your email</label>
              <input
                id="ownerEmail"
                maxLength={160}
                value={text.ownerEmail}
                onChange={(event) => update({ ownerEmail: event.target.value })}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="ownerStreet">Your street address</label>
            <input
              id="ownerStreet"
              maxLength={160}
              value={text.ownerStreet}
              onChange={(event) => update({ ownerStreet: event.target.value })}
            />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="ownerCity">Your city</label>
              <input
                id="ownerCity"
                maxLength={80}
                value={text.ownerCity}
                onChange={(event) => update({ ownerCity: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="ownerZip">Your ZIP code</label>
              <input
                id="ownerZip"
                maxLength={20}
                value={text.ownerZip}
                onChange={(event) => update({ ownerZip: event.target.value })}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="defendantName">Defendant name</label>
            <p className="hint" id="defendantName-hint">
              The insurer or person you would name. If you leave this blank, the
              draft uses the insurance company from the first step.
            </p>
            <input
              id="defendantName"
              maxLength={160}
              value={text.defendantName}
              aria-describedby="defendantName-hint"
              onChange={(event) => update({ defendantName: event.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="defendantStreet">Defendant street</label>
            <input
              id="defendantStreet"
              maxLength={160}
              value={text.defendantStreet}
              onChange={(event) => update({ defendantStreet: event.target.value })}
            />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="defendantCity">Defendant city</label>
              <input
                id="defendantCity"
                maxLength={80}
                value={text.defendantCity}
                onChange={(event) => update({ defendantCity: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="defendantZip">Defendant ZIP code</label>
              <input
                id="defendantZip"
                maxLength={20}
                value={text.defendantZip}
                onChange={(event) => update({ defendantZip: event.target.value })}
              />
            </div>
          </div>
          <div className="actions">
            <DownloadFormsButton />
          </div>
        </section>
        <DocumentTray />
        {amount !== null && amount > SMALL_CLAIMS_LIMIT ? (
          <p className="note" data-testid="amount-branch">
            The estimate you typed is {formatMoney(amount)}, which is more than
            $10,000. DC Courts describes Small Claims as $10,000 or less and Civil
            Actions as more than $10,000. Read the Civil Actions page before you
            use the small-claims forms.
          </p>
        ) : null}
        {amount !== null && amount <= SMALL_CLAIMS_LIMIT ? (
          <p className="note" data-testid="amount-branch">
            The estimate you typed is {formatMoney(amount)}. DC Courts describes
            Small Claims as $10,000 or less. A number inside that line does not
            mean the case will succeed, or that small claims is your only choice.
          </p>
        ) : null}

        <section>
          <h2>Official forms and pages</h2>
          <p>
            Use the DC court's own pages for current forms, fees, and hours, which
            are all subject to change. The court's eFiling page says people
            without a lawyer may file electronically, but that this is not
            required. The Small Claims page also lists filing in person, by mail,
            and by drop box.
          </p>
          <CourtLinkList />
        </section>

        <section>
          <h2>Suggested next step after the forms</h2>
          <p>
            If the case belongs in DC Small Claims, a practical sequence is:
          </p>
          <ol className="plain-list" data-testid="filing-steps">
            <li>File in DC Small Claims.</li>
            <li>
              Serve the insurer. The information sheet asks how the defendant will
              be served, and the Small Claims handbook explains service. This site
              does not tell you the correct way to serve your insurer.
            </li>
            <li>Bring the appraisal, the photos, and the body-shop invoice.</li>
          </ol>
        </section>

        <div className="actions">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => navigate("/appraisal")}
          >
            Back
          </button>
          <button type="submit" className="button" data-testid="file-continue">
            See your next step
          </button>
        </div>
      </form>
    </article>
  )
}
