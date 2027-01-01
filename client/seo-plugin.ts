import { createServer, type Plugin } from 'vite'
import path from 'node:path'
import { metadata, origin, pages } from './src/shared/config/seo.ts'
import { siteConfig } from './src/shared/config/site.ts'
import { projects } from './src/entities/project/api/projects.data.ts'
import { mobileCover } from './src/entities/project/lib/projectImage.ts'

const person = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: origin + '/',
  image: origin + siteConfig.avatarUrl,
  sameAs: Object.values(siteConfig.socials),
}).replaceAll('<', '\\u003c')

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

function render(html: string, path: string) {
  const { title, url, tags } = metadata(path)
  const head = [
    ...(path === '/' || path === '/about'
      ? [`<link rel="preload" as="image" type="image/avif" href="${siteConfig.avatarAvif}" fetchpriority="high" />`]
      : []),
    `<title>${escapeHtml(title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    ...Object.entries(tags).map(([key, value]) => {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      return `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
    }),
    `<script type="application/ld+json">${person}</script>`,
  ]
  return html.replace('<!-- page metadata -->', () => head.join('\n    '))
}

async function renderPages() {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  })
  try {
    const entry = await server.ssrLoadModule('/src/prerender.tsx')
    return entry.renderPages() as Record<string, string>
  } finally {
    await server.close()
  }
}

export function seoPlugin(): Plugin {
  return {
    name: 'portfolio-seo',
    enforce: 'post',
    transformIndexHtml(html, context) {
      if (!context.server) return html
      return render(html, new URL(context.originalUrl ?? '/', origin).pathname)
    },
    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset' || typeof index.source !== 'string' || !index.source.includes('<!-- page metadata -->')) {
          this.error('Missing HTML template for page metadata')
        }
        const template = index.source
        const rendered = await renderPages()
        for (const { path } of pages) {
          let source = render(template, path)
          // Start the matching lazy route with the HTML, before the router runs.
          const route = Object.values(bundle).find(chunk =>
            chunk.type === 'chunk' && chunk.isDynamicEntry &&
            chunk.facadeModuleId?.includes(`/src/pages${path}/`) && chunk.facadeModuleId.endsWith('Page.tsx'))
          if (route?.type === 'chunk') {
            const links = new Set<string>()
            const visit = (name: string) => {
              const chunk = bundle[name]
              if (chunk?.type !== 'chunk' || links.has(name) || template.includes('/' + name)) return
              links.add(name)
              chunk.imports.forEach(visit)
            }
            visit(route.fileName)
            const hints = Array.from(links, name => `<link rel="modulepreload" crossorigin href="/${name}">`)
            for (const css of route.viteMetadata?.importedCss ?? []) {
              hints.push(`<link rel="stylesheet" crossorigin href="/${css}">`)
            }
            if (path === '/projects' && projects[0]?.image) {
              hints.push(`<link rel="preload" as="image" media="(min-width:320px) and (max-width:767px) and (min-height:600px) and (prefers-reduced-motion:no-preference)" href="${mobileCover(projects[0].image)}">`)
            }
            source = source.replace('</head>', hints.join('\n    ') + '\n  </head>')
          }
          if (rendered[path]) {
            source = source
              .replace(/<(script type="module"|link rel="modulepreload")/g, '<$1 fetchpriority="low"')
              .replace('<div id="root"></div>', () => `<div id="root" data-route="${path}">${rendered[path]}</div>`)
          }
          if (path === '/') {
            index.source = source
          } else {
            this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source })
          }
        }
        const urls = pages.map(({ path }) => `  <url><loc>${escapeHtml(origin + path)}</loc></url>`)
        this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'),
        })
        this.emitFile({
          type: 'asset', fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`,
        })
      },
    },
  }
}
