import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { DocumentTray } from "../components/DocumentTray"
import { ExternalLink } from "../components/ExternalLink"
import { appraiserEmbedUrl, appraiserMapsUrl, appraiserQuery, mapPlace } from "../format"
import { usePageTitle } from "../use-page-title"

const PLACE_EXAMPLES = ["20001", "20009", "Arlington, VA", "21201"]

export function AppraisalPage() {
  usePageTitle("Independent appraisal")
  const navigate = useNavigate()
  const { text, update } = useClaim()
  const [placeDraft, setPlaceDraft] = useState(text.appraiserCity)
  const place = mapPlace(text.appraiserCity)
  const query = appraiserQuery(text.appraiserCity)
  const mapsUrl = appraiserMapsUrl(text.appraiserCity)
  const filing = text.path === "file"

  function showPlace(nextPlace: string) {
    setPlaceDraft(nextPlace)
    update({ appraiserCity: nextPlace })
  }

  return (
    <article className="page">
      <p className="kicker">{filing ? "Before you file" : "Support the amount"}</p>
      <h1>An appraisal is the usual proof of the dollar loss</h1>
      <p className="lede">
        A body-shop invoice shows what the repair cost. It does not, by itself,
        show how much the car's market value changed. An independent appraisal is
        the usual way to prove that dollar loss.
      </p>
      <p className="recommend">
        <span className="pill">Recommended</span>
        Finding an appraiser is recommended if you want to prove the amount. This
        website does not require you to hire one before you continue, and hiring
        one does not guarantee a result.
      </p>
      <p>
        Whether a court requires a licensed appraiser depends on the place. Do not
        assume a rule from another state applies in DC, and do not assume DC has
        no rule. If you need to know what a court will accept, confirm it with an
        attorney or the court.
      </p>
      <section className="callout">
        <h2>Find appraisers near you</h2>
        <p>
          Type a city or a ZIP code. The map moves to that place. For example,
          20001, 20009, Arlington, VA, or 21201. The button under the map opens
          Google Maps for <strong>{query}</strong>.
        </p>
        <div className="field">
          <label htmlFor="mapCity">City or ZIP code</label>
          <input
            id="mapCity"
            maxLength={120}
            placeholder="20001 or Arlington, VA"
            value={placeDraft}
            onChange={(event) => setPlaceDraft(event.target.value)}
            onBlur={() => update({ appraiserCity: placeDraft })}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                showPlace(placeDraft)
              }
            }}
          />
        </div>
        <div className="place-choices">
          {PLACE_EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              className={place === example ? "text-button place-choice place-choice-on" : "text-button place-choice"}
              onClick={() => showPlace(example)}
            >
              {example}
            </button>
          ))}
        </div>
        <button type="button" className="button button-secondary" onClick={() => showPlace(placeDraft)}>
          Show this place
        </button>
        <iframe
          key={place}
          className="map-frame"
          title={`Map of ${place}`}
          src={appraiserEmbedUrl(place)}
          referrerPolicy="no-referrer-when-downgrade"
          data-testid="appraiser-map"
        />
        <ExternalLink className="button" href={mapsUrl} testId="maps-link">
          Open this search in Google Maps
        </ExternalLink>
      </section>
      <DocumentTray />
      <div className="actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => navigate(filing ? "/path" : "/settlement")}
        >
          Back
        </button>
        <button
          type="button"
          className="button"
          data-testid="appraisal-continue"
          onClick={() => navigate(filing ? "/file" : "/next")}
        >
          {filing ? "Continue to filing" : "Continue to your next step"}
        </button>
      </div>
    </article>
  )
}
