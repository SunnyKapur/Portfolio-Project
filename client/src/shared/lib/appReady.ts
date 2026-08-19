const APP_READY_EVENT = 'app:ready'
let appReadyFired = false

export function markAppReady() {
  if (appReadyFired) return
  appReadyFired = true
  window.dispatchEvent(new Event(APP_READY_EVENT))
}

export function isAppReady() {
  return appReadyFired
}

export function onAppReady(callback: () => void): () => void {
  window.addEventListener(APP_READY_EVENT, callback)
  return () => window.removeEventListener(APP_READY_EVENT, callback)
}
