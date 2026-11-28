import { PDFDocument, StandardFonts, rgb } from "pdf-lib"
import { formatDate, formatMoney } from "./format"
import { SMALL_CLAIMS_LIMIT } from "./copy"
import type { TextDraft } from "./types"

function filled(value: string, empty = "________________"): string {
  const trimmed = value.trim()
  return trimmed || empty
}

function amountLine(amount: number | null): string {
  if (amount === null) {
    return "________________ (leave this for you to fill in; this website did not calculate a number)"
  }
  const money = formatMoney(amount)
  if (amount > SMALL_CLAIMS_LIMIT) {
    return `${money} (you typed this; it is more than the $10,000 line DC Courts uses for Small Claims)`
  }
  return `${money} (you typed this; this website did not calculate it)`
}

function controversyBand(amount: number | null): string {
  if (amount === null) return "Not entered"
  if (amount <= 500) return "$1 – $500"
  if (amount <= 2500) return "$500.01 – $2,500"
  if (amount <= SMALL_CLAIMS_LIMIT) return "$2,500.01 – $10,000"
  return "More than $10,000 (outside the small-claims line described by DC Courts)"
}

export async function buildStatementDraft(
  text: TextDraft,
  amount: number | null,
  fileNames: string[],
): Promise<Uint8Array> {
  const date = formatDate(text.accidentDate)
  const defendant = text.defendantName.trim() || text.insurer.trim()
  const story = text.accidentDescription.trim()
  const documents =
    fileNames.length > 0
      ? fileNames.join(", ")
      : "None are held in this browser tab yet."

  return renderPdf("DRAFT — Statement of Claim", [
    "Superior Court of the District of Columbia",
    "Civil Division — Small Claims and Conciliation Branch",
    "510 4th Street NW, Room 120, Washington, DC 20001",
    "",
    "This is a draft made from answers in the DC diminished-value guide. It is not the court's official form, and this website does not file it. Copy what is useful onto the official Statement of Claim from dccourts.gov, then file that official form.",
    "",
    "Plaintiff",
    `Name: ${filled(text.ownerName)}`,
    `Street: ${filled(text.ownerStreet)}`,
    `City: ${filled(text.ownerCity)}    ZIP: ${filled(text.ownerZip)}`,
    `Phone: ${filled(text.ownerPhone)}    Email: ${filled(text.ownerEmail)}`,
    "",
    "Defendant",
    `Name: ${filled(defendant)}`,
    `Street: ${filled(text.defendantStreet)}`,
    `City: ${filled(text.defendantCity)}    ZIP: ${filled(text.defendantZip)}`,
    "",
    "Claim",
    `Vehicle: ${filled(text.vehicle)}`,
    `Date of accident: ${date || "________________"}`,
    "Place of accident: Washington, DC",
    text.claimNumber.trim() ? `Insurance claim number: ${text.claimNumber.trim()}` : "Insurance claim number: ________________",
    "",
    "What happened:",
    story || "________________",
    "",
    "The vehicle was repaired. The remaining claim is for diminished value, meaning market value that can still be lower after the repair.",
    "",
    "Request for relief",
    amountLine(amount),
    "",
    "Documents to attach yourself (they are not inside this PDF):",
    documents,
    "",
    "Signature: ______________________________    Date: ______________",
  ])
}

export async function buildInformationDraft(
  text: TextDraft,
  amount: number | null,
): Promise<Uint8Array> {
  const defendant = text.defendantName.trim() || text.insurer.trim()
  return renderPdf("DRAFT — Small Claims Information Sheet", [
    "Superior Court of the District of Columbia",
    "Civil Division — Small Claims and Conciliation Branch",
    "",
    "This is a draft made from answers in the DC diminished-value guide. It is not the court's official Information Sheet. Use it to complete the official sheet from dccourts.gov. The official sheet also asks how the defendant will be served. This draft does not choose a service method.",
    "",
    `Plaintiff: ${filled(text.ownerName)}`,
    `Defendant: ${filled(defendant)}`,
    "Relationship to the lawsuit: Self (no attorney), if that is accurate for you.",
    "",
    `Amount in controversy, from the number you typed: ${controversyBand(amount)}`,
    amount === null
      ? "No dollar amount has been typed yet."
      : `Number typed: ${formatMoney(amount)}. This website did not calculate it.`,
    "",
    "Nature of suit to consider on the official sheet: property damage to an automobile.",
    "The official sheet has its own boxes. Check the box that matches your case. Do not rely on this sentence as the box you file.",
    "",
    `Phone: ${filled(text.ownerPhone)}`,
    `Email: ${filled(text.ownerEmail)}`,
    `Address: ${filled(text.ownerStreet)}, ${filled(text.ownerCity)} ${filled(text.ownerZip)}`,
  ])
}

export async function buildFilledForms(
  text: TextDraft,
  amount: number | null,
  fileNames: string[],
): Promise<Uint8Array> {
  const statement = await PDFDocument.load(await buildStatementDraft(text, amount, fileNames))
  const sheet = await PDFDocument.load(await buildInformationDraft(text, amount))
  const merged = await PDFDocument.create()
  for (const source of [statement, sheet]) {
    const copied = await merged.copyPages(source, source.getPageIndices())
    copied.forEach((page) => merged.addPage(page))
  }
  return merged.save()
}

export function downloadPdf(bytes: Uint8Array, filename: string) {
  const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

async function renderPdf(title: string, paragraphs: string[]): Promise<Uint8Array> {
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const margin = 54
  const width = 612
  const maxWidth = width - margin * 2
  let page = pdf.addPage([width, 792])
  let y = 742

  const newPage = () => {
    page = pdf.addPage([width, 792])
    y = 742
  }

  const write = (text: string, size: number, isBold: boolean) => {
    const face = isBold ? bold : font
    const words = text.split(/\s+/).filter(Boolean)
    const rows: string[] = []
    let line = ""
    for (const word of words) {
      const next = line ? `${line} ${word}` : word
      if (face.widthOfTextAtSize(next, size) > maxWidth && line) {
        rows.push(line)
        line = word
      } else {
        line = next
      }
    }
    if (line) rows.push(line)
    if (rows.length === 0) rows.push("")
    for (const row of rows) {
      if (y < 60) newPage()
      page.drawText(row, {
        x: margin,
        y,
        size,
        font: face,
        color: rgb(0.12, 0.1, 0.08),
      })
      y -= size + 4
    }
  }

  write(title, 16, true)
  y -= 6
  for (const paragraph of paragraphs) {
    if (!paragraph) {
      y -= 8
      continue
    }
    const heading =
      paragraph === "Plaintiff" ||
      paragraph === "Defendant" ||
      paragraph === "Claim" ||
      paragraph === "Request for relief" ||
      paragraph.startsWith("What happened")
    write(paragraph, heading ? 12 : 11, heading)
    y -= heading ? 4 : 2
  }

  return pdf.save()
}
