// One-off: downloads every project image listed in scripts/project-images.json
// into public/assets/projects/<slug>/. Safe to re-run (skips files that exist).
// Usage: pnpm images
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const list = JSON.parse(readFileSync(new URL('./project-images.json', import.meta.url), 'utf8'))
let ok = 0, skipped = 0
const failed = []

for (const { url, dest } of list) {
  if (existsSync(dest)) { skipped++; continue }
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
    ok++
    console.log('saved  ', dest)
  } catch (e) {
    failed.push(`${dest} (${e.message})`)
    console.log('FAILED ', dest, e.message)
  }
}
console.log(`\nDone. ${ok} downloaded, ${skipped} already there, ${failed.length} failed.`)
if (failed.length) console.log(failed.join('\n'))
