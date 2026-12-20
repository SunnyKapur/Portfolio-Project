export function projectImageSrcSet(image: string, widths: number[]) {
  if (!image.startsWith('https://images.unsplash.com/')) return undefined
  const url = new URL(image)
  return widths.map(width => {
    url.searchParams.set('w', String(width))
    return `${url.href} ${width}w`
  }).join(', ')
}
