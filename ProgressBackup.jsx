import React, { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { parseBackup, restore, snapshot } from './progress.js'

export function ProgressBackup() {
  const picker = useRef(null)
  const [backup, setBackup] = useState(null)
  const [replace, setReplace] = useState(false)
  const [message, setMessage] = useState('')

  function save() {
    try {
      const file = snapshot(localStorage)
      const url = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `PyPath-${file.savedAt.slice(0, 19).replaceAll(':', '-')}.json`
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      setMessage('Check Downloads or Files for your PyPath backup.')
    } catch {
      setMessage('Could not export progress. Check browser storage and download permissions.')
    }
  }
  async function select(event) {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    setMessage('')
    setReplace(false)
    try {
      if (file.size > 20 * 1024 * 1024) throw new Error('File too large')
      setBackup(parseBackup(await file.text()))
    } catch {
      setMessage('Choose a valid PyPath JSON backup. No progress was changed.')
    }
  }
  function apply() {
    try {
      restore(localStorage, backup.data, replace)
      location.reload()
    } catch {
      setMessage('Could not restore. Make sure your browser has space for this backup.')
    }
  }

  return (
    <section className="backup">
      <h2>Save progress</h2>
      <p>
        PyPath saves automatically in this browser. Keep a copy on your device or move it to another
        browser. Your file includes progress, drafts, checklists, notes, bookmarks and listening history.
      </p>
      <button className="primary" onClick={save}>
        <Download /> Download backup
      </button>
      <input
        hidden
        ref={picker}
        type="file"
        accept=".json,application/json"
        aria-label="Progress backup file"
        onChange={select}
      />
      {!backup ? (
        <button className="backupLink" onClick={() => picker.current.click()}>
          <Upload /> Restore from file
        </button>
      ) : (
        <>
          <div className="backupPreview">
            <h3>{new Date(backup.savedAt).toLocaleString()}</h3>
            <p>
              Activities completed: {backup.data.done?.length || 0} · Tracks heard:{' '}
              {backup.data.listened?.length || 0}
            </p>
            <p>
              Merge achievements and bookmarks. Restore profile, preferences and resume position from
              this file. Existing drafts and notes are kept by default.
            </p>
            <label>
              <input
                type="checkbox"
                checked={replace}
                onChange={(event) => setReplace(event.target.checked)}
              />{' '}
              Use backup drafts and notes when both copies exist
            </label>
          </div>
          <button className="primary" onClick={apply}>
            Restore and reload
          </button>
          <button className="backupLink" onClick={() => setBackup(null)}>
            Cancel
          </button>
        </>
      )}
      <p role="status">{message}</p>
    </section>
  )
}
