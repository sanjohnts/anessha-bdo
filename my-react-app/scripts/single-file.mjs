// Turns the Vite build in dist/ into one self-contained HTML file
// (CSS, JavaScript and favicon inlined), so it opens with a double-click.
// Run with: npm run build:single
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const out = resolve(root, '..', 'aneesha-bdo-single-file.html')

let html = readFileSync(join(dist, 'index.html'), 'utf8')
const read = (href) => readFileSync(join(dist, href.replace(/^\//, '')), 'utf8')

html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => `<style>\n${read(href)}\n</style>`)
html = html.replace(
  /<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/g,
  (_, src) => `<script type="module">\n${read(src).replace(/<\/script/gi, '<\\/script')}\n</script>`,
)
html = html.replace(/<link rel="icon" type="image\/svg\+xml" href="(\/[^"]+\.svg)"\s*\/?>/, (_, href) => {
  const svg = existsSync(join(dist, href)) ? read(href) : ''
  return `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(svg.trim())}" />`
})

// Inline images from public/ (e.g. the profile photo) that the page or script refers to as "/name.jpg".
const mime = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', gif: 'image/gif' }
for (const file of readdirSync(dist)) {
  const ext = file.split('.').pop().toLowerCase()
  if (!mime[ext]) continue
  const data = readFileSync(join(dist, file)).toString('base64')
  for (const q of ['"', "'", '`']) {
    html = html.split(`${q}/${file}${q}`).join(`${q}data:${mime[ext]};base64,${data}${q}`)
  }
}

const leftover = html.match(/(?:src|href)="\/(?!\/)[^"]*"|["'`]\/[\w-]+\.(?:jpe?g|png|webp|avif|gif|pdf)["'`]/g)
if (leftover) console.warn('Warning: these local files are not inlined:', leftover.join(', '))
writeFileSync(out, html)
console.log(`Wrote ${out} (${Math.round(html.length / 1024)} KB)`)
