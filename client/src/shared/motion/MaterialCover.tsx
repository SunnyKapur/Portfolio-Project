import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { mobileCover, projectImageSrcSet } from '@/entities/project/lib/projectImage'
import { useMediaQuery } from '@/shared/lib/hooks/useMediaQuery'
import type { Material } from './coverEffects'

const durations: Record<Material, number> = {
  'Paper burn': 2244, 'Ink reveal': 1370, 'Portal zoom': 1280,
  'Pond ripple': 1490, 'Glass shatter': 1190, 'Silk wave': 1420,
}

interface Props {
  src: string
  effect: Material
  variant: 'card' | 'banner' | 'work'
  sizes?: string
  previewReady?: boolean
  active?: boolean
}

export function MaterialCover({ src, effect, variant, previewReady, active, sizes = '(min-width: 900px) 800px, 95vw' }: Props) {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stop = useRef<(() => void) | undefined>(undefined)
  const timer = useRef<number | undefined>(undefined)
  const autoTimer = useRef<number | undefined>(undefined)
  const hoverAfter = useRef(0)
  const lastScroll = useRef(-Infinity)
  const request = useRef(0)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // A prerendered image can finish loading before React attaches onLoad.
    if (image.current?.complete && image.current.naturalWidth) setReady(true)
  }, [src])
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const priority = variant === 'banner' || active

  const cancel = useCallback(() => {
    window.clearTimeout(timer.current)
    window.clearTimeout(autoTimer.current)
    // A cancelled reveal must not suppress a quick return to this slide.
    hoverAfter.current = 0
    request.current++
    stop.current?.()
    stop.current = undefined
  }, [])

  const play = useCallback(async (x: number, y: number, stagger = 0) => {
    cancel()
    if (reduced || !ready || document.hidden) return
    const token = request.current
    const renderer = await import('./materials').catch(() => null)
    if (token !== request.current || !renderer || !canvas.current || !image.current || document.hidden) return
    // Don't build pixel maps while the visitor is moving through the card row.
    const start = () => {
      if (token !== request.current || !canvas.current || !image.current || document.hidden) return
      const wait = lastScroll.current + 160 + stagger - performance.now()
      if (wait > 0) {
        autoTimer.current = window.setTimeout(start, Math.ceil(wait))
        return
      }
      hoverAfter.current = performance.now() + durations[effect] + 380
      stop.current = renderer.playMaterial(canvas.current, image.current, effect, x, y, durations[effect], variant === 'card')
    }
    start()
  }, [cancel, effect, ready, reduced, variant])

  useEffect(() => {
    if (!ready || reduced || !image.current || previewReady === false) return
    // Preloaded neighbours occupy the same space as the active slide. Wait
    // for GSAP to finish and for the photo to be visible before playing once.
    let pending = true
    const scrolling = () => { lastScroll.current = performance.now() }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .55) {
        window.removeEventListener('scroll', scrolling, true)
        if (!entry.isIntersecting || !stop.current) {
          pending = true
          cancel()
        }
      } else if (pending) {
        pending = false
        if (variant !== 'banner') window.addEventListener('scroll', scrolling, { capture: true, passive: true })
        // Let entrances finish and stagger cards in the same row.
        const { left, width } = entry.boundingClientRect
        const stagger = variant === 'card' ? Math.max(0, left / width) * 160 : 0
        const delay = variant === 'card' ? 120 + stagger
          : variant === 'banner' ? 680 : previewReady ? 140 : 950
        autoTimer.current = window.setTimeout(() => {
          if (performance.now() >= hoverAfter.current) void play(width > 900 ? .73 : .55, .46, stagger)
        }, delay)
      }
    }, { threshold: [0, .55] })
    observer.observe(image.current)
    return () => {
      window.removeEventListener('scroll', scrolling, true)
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
      <picture className="block size-full">
        {variant === 'work' && <source media="(max-width: 767px)" srcSet={mobileCover(src)} />}
        <img ref={image} src={src} srcSet={projectImageSrcSet(src)} sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          alt="" fetchPriority={priority ? 'high' : variant === 'work' ? 'low' : 'auto'} decoding="async" onLoad={() => setReady(true)}
          className="size-full object-cover" />
      </picture>
      {!reduced && <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />}
    </div>
  )
}
