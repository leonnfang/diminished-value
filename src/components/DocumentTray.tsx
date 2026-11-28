import { useClaim } from "../claim-context"
import { FileGroup } from "./FileGroup"

export function DocumentTray() {
  const { files, addFiles, removeFile } = useClaim()
  const hasFiles =
    files.accident.length + files.repaired.length + files.invoice.length > 0

  return (
    <details className="tray" open={hasFiles}>
      <summary>Add photos or the invoice</summary>
      <p className="hint">
        Optional. Add them here if you skipped them earlier. They stay in this
        browser tab and are not uploaded.
      </p>
      <FileGroup
        id="later-accident"
        label="Photos of the accident"
        hint="JPG, PNG, WEBP, GIF, or HEIC."
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif"
        files={files.accident}
        onAdd={(list) => addFiles("accident", list)}
        onRemove={(id) => removeFile("accident", id)}
      />
      <FileGroup
        id="later-repaired"
        label="Photos of the car after repair"
        hint="Pictures from after the body shop finished."
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif"
        files={files.repaired}
        onAdd={(list) => addFiles("repaired", list)}
        onRemove={(id) => removeFile("repaired", id)}
      />
      <FileGroup
        id="later-invoice"
        label="Body-shop invoice"
        hint="A photo or a PDF of the repair bill."
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,.heic,.heif,application/pdf,.pdf"
        files={files.invoice}
        onAdd={(list) => addFiles("invoice", list)}
        onRemove={(id) => removeFile("invoice", id)}
      />
    </details>
  )
}
