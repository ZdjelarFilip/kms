// After `vite build`: one HTML file per address with that page's title, description and preview
// image, so a shared link shows the event or story it points to (link previews do not run JavaScript).
// The app itself is the same on every page. Also writes sitemap.xml from the same list of addresses.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { metaFor, allPaths, SITE } from '../src/data/pages.js'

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

  // /dogodki -> dist/dogodki.html, served at /dogodki (no trailing slash) on Cloudflare Pages.
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  written++
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${encodeURI(p)}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log(`prerender: ${written} pages, ${[...ogImages].length} rendered preview images, sitemap with ${paths.length} addresses`)
