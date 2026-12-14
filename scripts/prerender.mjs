// After `vite build`: one HTML file per address with that page's title, description and preview
// image, so a shared link shows the event or story it points to (link previews do not run JavaScript).
// The app itself is the same on every page. Also writes sitemap.xml from the same list of addresses.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { metaFor, allPaths, SITE } from '../src/data/pages.js'

// The app rendered to HTML per page (src/entry-server.js, built to dist-ssr by `npm run build`):
// the content is visible before the JavaScript has loaded, and the browser takes it over.
const ssr = existsSync('dist-ssr/entry-server.js') ? await import(new URL('../dist-ssr/entry-server.js', import.meta.url)) : null

const dist = 'dist'
const shell = readFileSync(join(dist, 'index.html'), 'utf8')
const stories = JSON.parse(readFileSync('src/data/stories.json', 'utf8'))
const ogDir = 'public/img/og'
const ogImages = new Set(existsSync(ogDir) ? readdirSync(ogDir) : [])

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta ${attr}="${key.replace(/[:.]/g, '\\$&')}" content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`index.html has no <meta ${attr}="${key}">`)
  return html.replace(re, `$1${esc(value)}$2`)
}

const paths = [...new Set(allPaths())]
let written = 0
for (const path of paths) {
  const appHtml = ssr ? await ssr.render(path) : ''
  const m = metaFor(path, { stories, ogImages })
  if (!m) throw new Error(`No page data for ${path}`)
  const url = `${SITE}${path === '/' ? '/' : path}`
  let html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
  html = setMeta(html, 'name', 'description', m.description)
  html = setMeta(html, 'property', 'og:title', m.ogTitle || m.title)
  html = setMeta(html, 'property', 'og:description', m.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', `${SITE}${encodeURI(m.image.src)}`)
  html = setMeta(html, 'property', 'og:image:width', m.image.w)
  html = setMeta(html, 'property', 'og:image:height', m.image.h)
  html = setMeta(html, 'property', 'og:image:alt', m.image.alt)
  if (m.jsonLd) html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`)

  if (ssr) html = html.replace('<div id="app"></div>', () => `<div id="app">${appHtml}</div>`)
  // /dogodki -> dist/dogodki.html, served at /dogodki (no trailing slash) on Cloudflare Pages.
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  written++
}

// Any address without a page: Cloudflare Pages answers with 404.html and the status 404, so search
// engines drop dead links and the browser shows the not-found page without a flash of the home page.
{
  const appHtml = ssr ? await ssr.render('/ta-stran-ne-obstaja') : ''
  let html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>Stran ne obstaja · KMŠ</title>`)
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '')
    .replace('</head>', '<meta name="robots" content="noindex" />\n  </head>')
  if (ssr) html = html.replace('<div id="app"></div>', () => `<div id="app">${appHtml}</div>`)
  writeFileSync(join(dist, '404.html'), html)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${encodeURI(p)}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
// Service worker: precache the app (all built files) and the pages people open on the go,
// so the programme opens without a connection once the site has been visited.
// Fonts: only the Latin subsets the Slovenian text uses (Fontsource also ships Cyrillic, Greek, Vietnamese).
const assets = readdirSync(join(dist, 'assets'))
  .filter((f) => /\.(js|css)$/.test(f) || (/\.woff2$/.test(f) && /-latin(-ext)?-/.test(f)))
  .map((f) => `/assets/${f}`)
const precache = ['/', '/dogodki', '/pisarna', '/kontakt', '/clanstvo', '/manifest.webmanifest', '/icon-192.png', '/img/logo-mark.png', ...assets]
const version = createHash('sha256').update(precache.join('\n') + shell).digest('hex').slice(0, 12)
const swFile = join(dist, 'sw.js')
const sw = readFileSync(swFile, 'utf8')
  .replace("const VERSION = 'dev'", `const VERSION = '${version}'`)
  .replace('const PRECACHE = []', `const PRECACHE = ${JSON.stringify(precache)}`)
if (!sw.includes(version)) throw new Error('sw.js placeholders not found')
writeFileSync(swFile, sw)

console.log(`prerender: ${written} pages, ${[...ogImages].length} rendered preview images, sitemap with ${paths.length} addresses, ${precache.length} files precached (sw ${version})`)
