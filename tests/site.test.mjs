import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { runInNewContext } from 'node:vm'
import { pages, navigation, sitePath, project } from '../src/data.ts'

const read = (name) => readFileSync(join('docs', name), 'utf8')
const publicPage = (path) => read(join(path, 'index.html'))
const localFile = (path) => {
  assert.ok(path.startsWith(sitePath('/')), path)
  return join('docs', path.slice(project.length), path.endsWith('/') ? 'index.html' : '')
}

for (const [key, meta] of Object.entries(pages)) {
  test(key + ' has meaningful HTML, working internal links and complete metadata', () => {
    const html = publicPage(meta.path)
    assert.ok(html.includes('<title>' + meta.title + '</title>'))
    assert.ok(html.includes('name="description" content="' + meta.description + '"'))
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1)
    assert.match(html, /<main id="main"/)
    assert.match(html, /property="og:image" content="https?:\/\/[^"]+\/dropguard-preview.jpg"/)
    assert.match(html, /rel="icon"/)
    assert.doesNotMatch(html, /—|lorem ipsum|localhost|\/workspace\/|<script[^>]*src="https?:/i)
    for (const dest of navigation) assert.ok(html.includes('href="' + sitePath(pages[dest].path) + '"'))
    for (const [tag] of html.matchAll(/<img\s[^>]+>/g)) assert.match(tag, /\balt="[^"]+"/)
    for (const [, path] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (path.startsWith('#')) assert.ok(html.includes('id="' + path.slice(1) + '"'), path)
      if (!path.startsWith('/')) continue
      assert.ok(existsSync(localFile(path.split(/[?#]/)[0])), path)
    }
    for (const [, set] of html.matchAll(/(?:imagesrcset|srcset)="([^"]+)"/gi)) {
      for (const pair of set.split(',')) {
        const path = pair.trim().split(' ')[0]
        assert.ok(existsSync(localFile(path)), path)
      }
    }
  })
}
test('Only intended pages appear in the sitemap, and the static 404 works', () => {
  const map = read('sitemap.xml')
  assert.equal((map.match(/<loc>/g) || []).length, 7)
  for (const [key, meta] of Object.entries(pages)) {
    assert.equal(map.includes(meta.path + '</loc>'), !['demo', 'missing'].includes(key))
  }
  assert.equal(read('404.html'), publicPage(pages.missing.path))
})
test('Original links retain the correct destinations, QR serials and anchors', () => {
  for (const [name, search, hash, to] of [
    ['story', '', '', '/about/'],
    ['paper', '', '', '/research/prospectus/'],
    ['technology', '', '', '/technology/'],
    ['research', '', '', '/research/'],
    ['insight', '', '', '/insight/'],
    ['insight', '?asset=DG-002', '#app', '/insight/sample/'],
    ['insight', '?asset=DG-001', '', '/insight/sample/'],
  ]) {
    const script = read(name + '.html').match(/<script>(.+?)<\/script>/s)[1]
    let target = null
    runInNewContext(script, {
      URLSearchParams,
      location: {
        hash,
        search,
        replace: (value) => {
          target = value
        },
      },
    })
    assert.equal(target, sitePath(to) + search + hash)
  }
})
test('Insight has six real captures and no standalone app dependency', () => {
  for (const id of ['dashboard', 'scan', 'component', 'event', 'inspect', 'replace']) {
    const bytes = readFileSync('docs/images/insight-' + id + '.jpg')
    assert.equal(bytes.readUInt16BE(0), 0xffd8)
    assert.ok(bytes.length > 10000)
  }
  assert.doesNotMatch(publicPage('/insight/'), /<iframe|<object/)
})

test('GitHub Pages paths include scripts, styles, lab, meshes and return links', () => {
  const home = publicPage('/')
  const lab = publicPage('/lab/')
  assert.ok(home.includes('href="/DropGuard/lab/"'))
  assert.ok(lab.includes('href="/DropGuard/"'))
  assert.ok(lab.includes('href="/DropGuard/research/"'))
  assert.match(lab, /id="offsets"/)
  assert.ok(existsSync('docs/.nojekyll'))
  const script = read(home.match(/<script type="module" src="([^"]+)/)[1].slice(project.length))
  assert.match(script, /models\/DG-/)
  assert.ok(script.includes(project))
  const css = read(home.match(/<link rel="stylesheet" href="([^"]+)/)[1].slice(project.length))
  for (const [, url] of css.matchAll(/url\(["']?([^"'()]+?)["']?\)/g)) {
    if (url.startsWith('data:')) continue
    assert.ok(existsSync(join('docs/assets', url)), url)
  }
  assert.ok(home.includes('https://aeropraneethcodes.github.io/DropGuard/'))
  assert.ok(read('sitemap.xml').includes(project + '/lab/'))
})
