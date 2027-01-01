export function mobileCover(image: string) {
  return image.replace(/\.webp$/, '-960.webp')
}

export function projectImageSrcSet(image: string) {
  if (!image.startsWith('/images/projects/') || !image.endsWith('.webp')) return undefined
  const base = image.slice(0, -'.webp'.length)
  return `${base}-480.webp 480w, ${base}-960.webp 960w, ${image} 1774w`
}
