import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { projectImageSrcSet } from '@/entities/project/lib/projectImage'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import type { Material } from './coverEffects'

const durations: Record<Material, number> = {
  'Paper burn': 1580, 'Ink reveal': 1370, 'Portal zoom': 1280,
  'Pond ripple': 1490, 'Glass shatter': 1190, 'Silk wave': 1420,
}

interface Props {
  src: string
  effect: Material
  variant: 'card' | 'banner' | 'work'
  sizes?: string
  previewReady?: boolean
}

export function MaterialCover({ src, effect, variant, previewReady, sizes = '(min-width: 900px) 800px, 95vw' }: Props) {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stop = useRef<(() => void) | undefined>(undefined)
  const timer = useRef<number | undefined>(undefined)
  const autoTimer = useRef<number | undefined>(undefined)
  const hoverAfter = useRef(0)
  const request = useRef(0)
  const [ready, setReady] = useState(false)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  const cancel = useCallback(() => {
    window.clearTimeout(timer.current)
    window.clearTimeout(autoTimer.current)
    request.current++
    stop.current?.()
    stop.current = undefined
  }, [])

  const play = useCallback(async (x: number, y: number) => {
    cancel()
    if (reduced || !ready || document.hidden) return
    const token = request.current
    // Ignore accidental re-entry across the title or controls during playback.
    hoverAfter.current = performance.now() + durations[effect] + 380
    const renderer = await import('./materials').catch(() => null)
    if (token !== request.current || !renderer || !canvas.current || !image.current || document.hidden) return
    stop.current = renderer.playMaterial(canvas.current, image.current, effect, x, y, durations[effect])
  }, [cancel, effect, ready, reduced])

  useEffect(() => {
    if (!ready || reduced || !image.current || previewReady === false) return
    // Preloaded neighbours occupy the same space as the active slide. Wait
    // for GSAP to finish and for the photo to be visible before playing once.
    let pending = true
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        pending = true
        cancel()
      } else if (pending && entry.intersectionRatio >= .55) {
        pending = false
        // Let entrances finish and stagger cards in the same row.
        const { left, width } = entry.boundingClientRect
        const delay = variant === 'card' ? 120 + Math.max(0, left / width) * 160
          : variant === 'banner' ? 680 : previewReady ? 140 : 950
        autoTimer.current = window.setTimeout(() => {
          if (performance.now() >= hoverAfter.current) void play(width > 900 ? .73 : .55, .46)
        }, delay)
      }
    }, { threshold: [0, .55] })
    observer.observe(image.current)
    return () => {
      observer.disconnect()
      cancel()
    }
  }, [play, ready, reduced, variant, previewReady, cancel])

  function preview(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !ready || reduced || previewReady === false || performance.now() < hoverAfter.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(.8, Math.max(.2, (event.clientX - rect.left) / rect.width))
    // Skip cards the pointer merely crosses during a scroll.
    const y = Math.min(.75, Math.max(.25, (event.clientY - rect.top) / rect.height))
    timer.current = window.setTimeout(() => void play(x, y), 260)
  }

  return (
    <div className={'cover-art cover-' + variant} data-effect={effect}
      onPointerEnter={preview} onPointerLeave={() => window.clearTimeout(timer.current)}>
      <img ref={image} src={src} srcSet={projectImageSrcSet(src)} sizes={sizes}
        loading={variant === 'card' || variant === 'work' ? 'lazy' : 'eager'}
        alt="" fetchPriority={variant === 'banner' ? 'high' : 'auto'} decoding="async" onLoad={() => setReady(true)}
        className="size-full object-cover" />
      {!reduced && <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />}
    </div>
  )
}
