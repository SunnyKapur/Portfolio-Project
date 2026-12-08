import { useMemo, useSyncExternalStore } from 'react'

const getServerSnapshot = () => false

export function useMediaQuery(query: string): boolean {
  const { subscribe, getSnapshot } = useMemo(() => {
    const mql = typeof window === 'undefined' ? undefined : window.matchMedia(query)
    return {
      subscribe(onChange: () => void) {
        mql?.addEventListener('change', onChange)
        return () => mql?.removeEventListener('change', onChange)
      },
      getSnapshot: () => mql?.matches ?? false,
    }
  }, [query])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
