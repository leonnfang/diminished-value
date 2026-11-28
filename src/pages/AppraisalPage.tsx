import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { DocumentTray } from "../components/DocumentTray"
import { ExternalLink } from "../components/ExternalLink"
import { appraiserEmbedUrl, appraiserMapsUrl, appraiserQuery, mapPlace } from "../format"
import { usePageTitle } from "../use-page-title"

type PlacePoint = { lat: string; lon: string; label: string }

export function AppraisalPage() {
  usePageTitle("Independent appraisal")
  const navigate = useNavigate()
  const { text, update } = useClaim()
  const [placeDraft, setPlaceDraft] = useState(text.appraiserCity)
  const [point, setPoint] = useState<PlacePoint | null>(null)
  const [status, setStatus] = useState("")
  const place = mapPlace(text.appraiserCity)
  const query = appraiserQuery(text.appraiserCity)
  const mapsUrl = appraiserMapsUrl(text.appraiserCity)
  const filing = text.path === "file"

  async function searchAppraisers(nextPlace: string) {
    const queryPlace = nextPlace.trim() || "Washington, DC"
    setPlaceDraft(nextPlace.trim())
    update({ appraiserCity: nextPlace.trim() })
    setStatus("Looking up that city or ZIP code…")
    try {
      const url = new URL("https://nominatim.openstreetmap.org/search")
      url.searchParams.set("format", "json")
      url.searchParams.set("limit", "1")
      url.searchParams.set("countrycodes", "us")
      url.searchParams.set("q", queryPlace)
      const response = await fetch(url)
      if (!response.ok) throw new Error("lookup failed")
      const results = (await response.json()) as Array<{ lat: string; lon: string; display_name: string }>
      const found = results[0]
      if (!found) {
        setPoint(null)
        setStatus("That city or ZIP code was not found in the United States. Try another one.")
        return
      }
      setPoint({ lat: found.lat, lon: found.lon, label: found.display_name })
      setStatus("")
    } catch {
      setPoint(null)
      setStatus("The map search did not respond. Use the Google Maps button below.")
    }
  }

  useEffect(() => {
    void searchAppraisers(text.appraiserCity)
    // Search once for the city already saved from step 1.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <article className="page">
      <p className="kicker">{filing ? "Before you file" : "Support the amount"}</p>
      <h1>An appraisal is the usual proof of the dollar loss</h1>
      <p>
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
          Enter your city or ZIP code. The map searches for appraisers around
          that place. If you leave it blank, the search starts in Washington, DC.
        </p>
        <div className="field">
          <label htmlFor="mapCity">City or ZIP code</label>
          <input
            id="mapCity"
            maxLength={120}
            placeholder="City or ZIP code"
            value={placeDraft}
            onChange={(event) => setPlaceDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                void searchAppraisers(placeDraft)
              }
            }}
          />
        </div>
        <button
          type="button"
          className="button"
          data-testid="search-appraisers"
          onClick={() => void searchAppraisers(placeDraft)}
        >
          Search appraisers
        </button>
        {status ? <p className="hint">{status}</p> : null}
        {point ? (
          <iframe
            key={`${point.lat},${point.lon}`}
            className="map-frame"
            title={`Appraisers near ${place}`}
            src={appraiserEmbedUrl(point.lat, point.lon)}
            referrerPolicy="no-referrer-when-downgrade"
            data-testid="appraiser-map"
          />
        ) : null}
        <p className="hint">
          Pins on the map are places Google lists for “{query}”. You choose who
          to contact.
        </p>
        <ExternalLink className="button button-secondary" href={mapsUrl} testId="maps-link">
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
