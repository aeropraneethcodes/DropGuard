import { build } from 'esbuild'
import { cp, mkdir, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { project, sitePath } from '../src/data.ts'

const origin = (process.env.SITE_ORIGIN || 'https://aeropraneethcodes.github.io').replace(
  /\/$/,
  '',
)
const out = 'docs'
const site = origin + project
const production = { 'process.env.NODE_ENV': '"production"' }
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

await mkdir('.build', { recursive: true })
await build({
  entryPoints: ['src/render.tsx'],
  outfile: '.build/render.cjs',
  platform: 'node',
  format: 'cjs',
  packages: 'external',
  define: production,
  bundle: true,
  jsx: 'automatic',
})
process.env.NODE_ENV = 'production'
const { render, pages } = (await import('../.build/render.cjs')).default
await rm(out, { recursive: true, force: true })
await cp('public', out, { recursive: true })
const { metafile } = await build({
  entryPoints: ['src/client.tsx', 'src/style.css'],
  outdir: out + '/assets',
  entryNames: '[name]-[hash]',
  minify: true,
  platform: 'browser',
  format: 'esm',
  target: 'es2020',
  jsx: 'automatic',
  bundle: true,
  define: production,
  metafile: true,
  external: ['../fonts/*', '/fonts/*', '/images/*', '/brand/*'],
  legalComments: 'linked',
})
const asset = (ext) =>
  Object.keys(metafile.outputs)
    .find((f) => f.endsWith(ext))
    .slice(out.length)
const js = asset('.js'),
  css = asset('.css')
const urls = []
for (const [key, meta] of Object.entries(pages)) {
  const noIndex = key === 'missing' || key === 'demo'
  const url = escape(site + meta.path)
  const title = escape(meta.title),
    description = escape(meta.description)
  const doc = `<!doctype html>
<html lang="en" id="top">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${noIndex ? 'noindex' : 'index, follow'}">
<meta name="theme-color" content="#F5F4EF">
${noIndex ? '' : '<link rel="canonical" href="' + url + '">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="DropGuard">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${escape(site)}/dropguard-preview.jpg">
<meta property="og:image:alt" content="DropGuard P01 cartridge and mounting rail concept">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${project}/logo.svg">
<link rel="preload" href="${project}/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${project + css}">
<script type="module" src="${project + js}"></script>
<noscript><style>.menu,.hardware button,.enlarge span,.view-icon{display:none!important}.nav-wrap{flex-wrap:wrap;height:auto!important;padding:12px 0!important}.site-top #nav{display:flex!important;position:static!important;flex-wrap:wrap;flex-direction:row!important;padding:0!important;gap:15px!important}</style></noscript>
</head>
<body><div id="root" data-page="${key}">${render(key)}</div></body>
</html>`
  const target = join(out, meta.path)
  await mkdir(target, { recursive: true })
  await writeFile(join(target, 'index.html'), doc)
  if (key === 'missing') await writeFile(out + '/404.html', doc)
  if (!noIndex) urls.push('<url><loc>' + url + '</loc></url>')
}
// Existing print links, browser bookmarks and QR labels should keep working.
for (const [old, page] of Object.entries({
  research: 'research',
  technology: 'technology',
  insight: 'insight',
  story: 'about',
  about: 'about',
  paper: 'paper',
})) {
  const to = sitePath(pages[page].path)
  const detect =
    page === 'insight'
      ? 'if(new URLSearchParams(location.search).has("asset")||location.hash==="#app")to="' + sitePath('/insight/sample/') + '";'
      : ''
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>DropGuard</title><link rel="canonical" href="${origin + to}"><script>let to="${to}";${detect}location.replace(to+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript></head><body><a href="${to}">Continue to DropGuard</a></body></html>`
  await writeFile(join(out, old + '.html'), html)
}
await writeFile(out + '/.nojekyll', '')
// The experimental lab remains noindex and is excluded from the sitemap.
await writeFile(
  out + '/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join('') +
    '</urlset>',
)
await writeFile(out + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n')
console.log('Built ' + Object.keys(pages).length + ' pre-rendered pages and legacy routes in docs/.')
