import { type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { FileGroup } from "../components/FileGroup"
import { todayIso } from "../format"
import { usePageTitle } from "../use-page-title"

export function IntakePage() {
  usePageTitle("Start")
  const navigate = useNavigate()
  const { text, files, update, addFiles, removeFile } = useClaim()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate(text.jurisdiction === "other" ? "/outside-dc" : "/path")
  }

  return (
    <article className="page">
      <p className="kicker">Step 1</p>
      <h1>Where did the accident happen?</h1>
      <form
        className="stack"
        onSubmit={onSubmit}
        noValidate
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => event.preventDefault()}
      >
        <fieldset className="choice-set">
          <legend className="sr-only">Where did the accident happen?</legend>
          <p className="hint">
            This is the first question. This guide is for DC courts only. Choose
            Washington, DC to continue. Choose somewhere else if the accident was
            not in DC. You can also continue without choosing.
          </p>
          <label className={text.jurisdiction === "dc" ? "choice choice-checked" : "choice"}>
            <input
              type="radio"
              name="jurisdiction"
              value="dc"
              checked={text.jurisdiction === "dc"}
              onChange={() => update({ jurisdiction: "dc" })}
            />
            <span>
              <span className="choice-title">Washington, DC</span>
              <span className="choice-body">
                Continue in the diminished-value guide for DC courts.
              </span>
            </span>
          </label>
          <label className={text.jurisdiction === "other" ? "choice choice-checked" : "choice"}>
            <input
              type="radio"
              name="jurisdiction"
              value="other"
              checked={text.jurisdiction === "other"}
              onChange={() => update({ jurisdiction: "other" })}
            />
            <span>
              <span className="choice-title">Somewhere else</span>
              <span className="choice-body">
                This guide stops. It does not cover other courts.
              </span>
            </span>
          </label>
          {text.jurisdiction === "other" ? (
            <div className="field">
              <label htmlFor="otherPlace">Where did it happen?</label>
              <input
                id="otherPlace"
                name="otherPlace"
                maxLength={160}
                value={text.otherPlace}
                onChange={(event) => update({ otherPlace: event.target.value })}
              />
            </div>
          ) : null}
        </fieldset>
        <p className="note">
          Nothing on this page is required. Leave any blank and add it on a later
          step. Typed answers stay in this browser tab until you close it. Photos
          and the invoice stay only until you refresh or close the tab. They are
          not uploaded.
        </p>
        <div className="field">
          <label htmlFor="ownerName">Your name</label>
          <input
            id="ownerName"
            name="ownerName"
            autoComplete="name"
            maxLength={120}
            value={text.ownerName}
            onChange={(event) => update({ ownerName: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="vehicle">Vehicle</label>
          <p className="hint" id="vehicle-hint">
            Year, make, and model. For example, 2019 Honda Accord.
          </p>
          <input
            id="vehicle"
            name="vehicle"
            maxLength={120}
            value={text.vehicle}
            aria-describedby="vehicle-hint"
            onChange={(event) => update({ vehicle: event.target.value })}
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="insurer">Insurance company</label>
            <p className="hint" id="insurer-hint">
              The company you might contact. This page does not notify them.
            </p>
            <input
              id="insurer"
              name="insurer"
              maxLength={160}
              value={text.insurer}
              aria-describedby="insurer-hint"
              onChange={(event) => update({ insurer: event.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="claimNumber">Claim number</label>
            <p className="hint" id="claimNumber-hint">
              Optional. Include it if you already have one.
            </p>
            <input
              id="claimNumber"
              name="claimNumber"
              maxLength={80}
              value={text.claimNumber}
              aria-describedby="claimNumber-hint"
              onChange={(event) => update({ claimNumber: event.target.value })}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="accidentDate">Date of the accident</label>
          <input
            id="accidentDate"
            name="accidentDate"
            type="date"
            max={todayIso()}
            value={text.accidentDate}
            onChange={(event) => update({ accidentDate: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="accidentDescription">What happened</label>
          <p className="hint" id="accidentDescription-hint">
            Where you were, how the cars made contact, and what was damaged.
          </p>
          <textarea
            id="accidentDescription"
            name="accidentDescription"
            rows={6}
            maxLength={5000}
            value={text.accidentDescription}
            aria-describedby="accidentDescription-hint"
            onChange={(event) => update({ accidentDescription: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="appraiserCity">ZIP code</label>
          <p className="hint" id="appraiserCity-hint">
            Optional. If you enter it here, the appraiser map uses this ZIP code.
          </p>
          <input
            id="appraiserCity"
            name="appraiserCity"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            placeholder="ZIP code"
            value={text.appraiserCity}
            aria-describedby="appraiserCity-hint"
            onChange={(event) => update({ appraiserCity: event.target.value })}
          />
        </div>
        <FileGroup
          id="accident"
          label="Photos of the accident"
          hint="Optional now. You can add them on a later step."
          accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif"
          files={files.accident}
          onAdd={(list) => addFiles("accident", list)}
          onRemove={(id) => removeFile("accident", id)}
        />
        <FileGroup
          id="repaired"
          label="Photos of the car after repair"
          hint="Optional now. You can add them on a later step."
          accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif"
          files={files.repaired}
          onAdd={(list) => addFiles("repaired", list)}
          onRemove={(id) => removeFile("repaired", id)}
        />
        <FileGroup
          id="invoice"
          label="Body-shop invoice"
          hint="Optional now. A photo or a PDF. You can add it on a later step."
          accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif,application/pdf,.pdf"
          files={files.invoice}
          onAdd={(list) => addFiles("invoice", list)}
          onRemove={(id) => removeFile("invoice", id)}
        />
        <div className="actions">
          <button type="button" className="button button-secondary" onClick={() => navigate("/")}>
            Back
          </button>
          <button type="submit" className="button" data-testid="intake-continue">
            Continue
          </button>
        </div>
      </form>
    </article>
  )
}
