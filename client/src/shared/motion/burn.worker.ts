import { paperBurn } from './paperBurn'

type Start = { source: ImageData; origin: { x: number; y: number } }
let surface: OffscreenCanvas
let paint: ReturnType<typeof paperBurn>

// The main thread requests the next frame only after presenting this one.
self.onmessage = ({ data }: MessageEvent<Start | number>) => {
  if (typeof data !== 'number') {
    surface = new OffscreenCanvas(data.source.width, data.source.height)
    paint = paperBurn(surface.getContext('2d')!, data.source, data.origin)
  }
  paint(typeof data === 'number' ? data : 0)
  const bitmap = surface.transferToImageBitmap()
  self.postMessage(bitmap, { transfer: [bitmap] })
}
