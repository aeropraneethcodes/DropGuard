import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

import { project } from '../src/data.ts'
const root = resolve('docs')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.xml': 'application/xml',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.stl': 'model/stl',
  '.txt': 'text/plain',
}
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    // A local-only responsive inspection fixture. This file is outside docs/.
    if (url.pathname === '/review-layouts') {
      res.writeHead(200, { 'Content-Type': types['.html'] })
      res.end(await readFile('scripts/layouts.html'))
      return
    }
    if (url.pathname === '/' || url.pathname === project) {
      res.writeHead(302, { Location: project + '/' + url.search })
      res.end()
      return
    }
    if (!url.pathname.startsWith(project + '/')) throw Error()
    let file = resolve(root, '.' + decodeURIComponent(url.pathname.slice(project.length)))
    if (file !== root && !file.startsWith(root + sep)) throw Error()
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html')
    const bytes = await readFile(file)
    res.writeHead(200, {
      'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    })
    res.end(bytes)
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] })
    res.end(await readFile(root + '/404.html'))
  }
})
const option = (name) =>
  process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined
const port = Number(option('--port') || process.env.PORT || 4173)
server.listen(port, option('--host') || process.env.HOST || '127.0.0.1', () =>
  console.log('DropGuard preview on port ' + port),
)
