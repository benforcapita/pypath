import React, { useState, useEffect } from 'react'
import { Download } from 'lucide-react'

let promptEvent
const update = () => window.dispatchEvent(new Event('installchange'))
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  promptEvent = event
  update()
})
window.addEventListener('appinstalled', () => {
  promptEvent = null
  update()
})
const supported = import.meta.env.PROD && 'serviceWorker' in navigator
let status = supported
  ? 'Saving lessons for offline use…'
  : 'Offline mode requires the production build on HTTPS or localhost.'
if (supported) {
  navigator.serviceWorker
    .register('/sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      status = 'Ready offline, including lesson audio and the Python editor.'
    })
    .catch(() => {
      status = 'Offline setup failed. Reconnect and reload.'
    })
    .finally(update)
}
export function Install() {
  const [, refresh] = useState(0)
  useEffect(() => {
    const change = () => refresh((x) => x + 1)
    window.addEventListener('installchange', change)
    return () => window.removeEventListener('installchange', change)
  }, [])
  const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone
  return (
    <details className="card instructions install">
      <summary>
        <Download />
        {installed ? 'Offline access' : 'Install PyPath'}
      </summary>
      <p>{status}</p>
      {!installed &&
        (promptEvent ? (
          <button
            className="primary"
            type="button"
            onClick={async () => {
              const event = promptEvent
              promptEvent = null
              await event.prompt()
              update()
            }}
          >
            Add to home screen
          </button>
        ) : (
          <p>
            On iPhone, open in Safari, tap Share, then Add to Home Screen. On Android, open the Chrome
            menu and choose Install app or Add to Home screen.
          </p>
        ))}
    </details>
  )
}
