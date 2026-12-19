// Adapt the GitHub Pages static build for Vercel's root URL.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://dropguard-conrad.vercel.app'
async function adapt(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) await adapt(path)
    else if (/\.(html|js|css|xml|txt)$/.test(entry.name) && !entry.name.endsWith('.LEGAL.txt')) {
      const original = await readFile(path, 'utf8')
      const updated = original
        .replaceAll('https://aeropraneethcodes.github.io/DropGuard', origin)
        .replace(/(["'`])\/DropGuard(?=\/|["'`])/g, '$1')
      if (updated !== original) await writeFile(path, updated)
    }
  }
}
await adapt('docs')
console.log('Adapted DropGuard static output for Vercel.')
