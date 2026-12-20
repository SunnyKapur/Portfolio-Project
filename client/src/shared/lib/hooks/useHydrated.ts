import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const client = () => true
const server = () => false

// Keep build-time HTML and the first hydration pass identical.
export function useHydrated() {
  return useSyncExternalStore(subscribe, client, server)
}
