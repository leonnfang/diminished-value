import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useClaim } from "../claim-context"
import { DocumentTray } from "../components/DocumentTray"
import { ExternalLink } from "../components/ExternalLink"
import { appraiserEmbedUrl, appraiserMapsUrl, appraiserQuery, savedZip, zipCode } from "../format"
import { usePageTitle } from "../use-page-title"

type ZipPoint = { zip: string; lat: string; lon: string; label: string }

export function AppraisalPage() {
  usePageTitle("Independent appraisal")
  const navigate = useNavigate()
  const { text, update } = useClaim()
  const initialZip = savedZip(text)
  const [loadedZip] = useState(initialZip)
  const [zipDraft, setZipDraft] = useState(initialZip)
  const [point, setPoint] = useState<ZipPoint | null>(null)
  const [status, setStatus] = useState("")
  const filing = text.path === "file"
  const activeZip = point?.zip ?? initialZip
  const query = activeZip ? appraiserQuery(activeZip) : ""
  const mapsUrl = activeZip ? appraiserMapsUrl(activeZip) : ""

  async function searchZip(raw: string) {
    const zip = zipCode(raw)
    setZipDraft(raw.trim())
    if (!zip) {
      setPoint(null)
      setStatus("Enter a 5-digit ZIP code.")
      return
    }
    update({ appraiserCity: zip })
    setStatus("Finding appraisers near that ZIP code…")
    try {
      const response = await fetch(`https://api.zippopotam.us/us/${zip}`)
      if (!response.ok) {
        setPoint(null)
        setStatus("That ZIP code was not found. Try another 5-digit ZIP code.")
        return
      }
      const data = (await response.json()) as {
        places?: Array<{ latitude: string; longitude: string; "place name": string; "state abbreviation": string }>
      }
      const place = data.places?.[0]
      if (!place) {
        setPoint(null)
        setStatus("That ZIP code was not found. Try another 5-digit ZIP code.")
        return
      }
      setPoint({
        zip,
        lat: place.latitude,
        lon: place.longitude,
        label: `${place["place name"]}, ${place["state abbreviation"]} ${zip}`,
      })
      setStatus("")
    } catch {
      setPoint(null)
      setStatus("The ZIP code lookup did not respond. Use the Google Maps button below if it is available.")
    }
  }

  useEffect(() => {
    if (initialZip) void searchZip(initialZip)
    // Use a ZIP code already entered on an earlier step.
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
        <h2>Find appraisers near a ZIP code</h2>
        <p>
          {loadedZip && zipCode(zipDraft) === loadedZip
            ? `Using ZIP code ${loadedZip} from earlier. You can change it.`
            : "Enter a 5-digit ZIP code. The map then shows appraisers near that ZIP code."}
        </p>
        <div className="field">
          <label htmlFor="mapZip">ZIP code</label>
          <input
            id="mapZip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={10}
            placeholder="ZIP code"
            value={zipDraft}
            onChange={(event) => {
              const next = event.target.value
              setZipDraft(next)
              if (zipCode(next)) void searchZip(next)
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                void searchZip(zipDraft)
              }
            }}
          />
        </div>
        <button type="button" className="button" data-testid="search-appraisers" onClick={() => void searchZip(zipDraft)}>
          Find appraisers
        </button>
        {status ? <p className="hint">{status}</p> : null}
        {point ? (
          <>
            <p className="hint">Appraisers near {point.label}.</p>
            <iframe
              key={`${point.zip}-${point.lat}`}
              className="map-frame"
              title={`Appraisers near ${point.zip}`}
              src={appraiserEmbedUrl(point.zip, point.lat, point.lon)}
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="appraiser-map"
            />
          </>
        ) : null}
        {mapsUrl ? (
          <ExternalLink className="button button-secondary" href={mapsUrl} testId="maps-link">
            Open appraisers near {activeZip} in Google Maps
          </ExternalLink>
        ) : null}
        {query ? <p className="hint">Google search: {query}</p> : null}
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
