import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { parseBackup, serializeBackup } from '@/lib/progress'
import type { ProgressState } from '@/types/learning'

type BackupControlsProps = {
  progress: ProgressState
  saveFailed: boolean
  onImport: (progress: ProgressState) => void
}

export function BackupControls({ progress, saveFailed, onImport }: BackupControlsProps) {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)

  function exportBackup() {
    setError('')
    const blob = new Blob([serializeBackup(progress)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `ai-foundations-backup-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
    setStatus('Backup exported. Keep the JSON file somewhere safe.')
  }

  async function importBackup(file: File | undefined) {
    if (!file) return
    setStatus('')
    setError('')
    try {
      const restored = parseBackup(await file.text())
      onImport(restored)
      setStatus('Backup validated and restored successfully.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The backup could not be imported.')
    } finally {
      if (fileInput.current) fileInput.current.value = ''
    }
  }

  return (
    <div>
      <header className="border-b border-border pb-7">
        <p className="font-semibold text-primary">Local progress</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">Backup and restore</h1>
        <p className="reading-measure mt-4">
          Progress saves automatically in this browser on this device. It does not sync between your phone and laptop. Clearing browser data can erase it, so export a backup regularly.
        </p>
        <p className={`mt-4 rounded-xl p-4 ${saveFailed ? 'status-error' : 'status-success'}`} role="status">
          {saveFailed ? 'Automatic saving failed. Export a backup now and check browser storage permissions.' : `Automatic browser saving is working. Last update: ${new Date(progress.updatedAt).toLocaleString()}`}
        </p>
      </header>

      <section className="border-b border-border py-7" aria-labelledby="export-title">
        <h2 id="export-title" className="text-2xl">Export a backup</h2>
        <p className="reading-measure mt-3 text-muted-foreground">Download a JSON file containing completed lessons, assessment attempts, review cards, and review-queue state. No account information or secrets are included.</p>
        <button
          type="button"
          className="app-transition tap-target mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
          onClick={exportBackup}
        >
          <Download size={19} aria-hidden="true" /> Export JSON backup
        </button>
      </section>

      <section className="py-7" aria-labelledby="import-title">
        <h2 id="import-title" className="text-2xl">Restore a backup</h2>
        <p className="reading-measure mt-3 text-muted-foreground">The file is validated before it replaces the progress in this browser. Invalid files are rejected.</p>
        <input
          ref={fileInput}
          className="peer sr-only"
          id="backup-file"
          type="file"
          accept=".json,application/json"
          onChange={(event) => importBackup(event.target.files?.[0])}
        />
        <label
          htmlFor="backup-file"
          className="app-transition tap-target mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary bg-white px-6 py-3 font-semibold text-primary peer-focus-visible:ring-4 peer-focus-visible:ring-ring/30 peer-focus-visible:ring-offset-2"
        >
          <Upload size={19} aria-hidden="true" /> Choose JSON backup
        </label>
      </section>

      <div aria-live="polite">
        {status && <p className="status-success rounded-xl p-4">{status}</p>}
        {error && <p className="status-error mt-3 rounded-xl p-4">{error}</p>}
      </div>
    </div>
  )
}
