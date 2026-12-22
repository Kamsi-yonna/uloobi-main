// Runs `sync` (scripts/sync.mjs) whenever Nuxt starts for `pnpm dev` or `pnpm generate`/`build`,
// then makes sure every project gets its own page in the generated site.
//
//   SKIP_SYNC=1 pnpm dev      start without syncing
//
// If the sync fails (offline, missing CSV), it warns and carries on with the last saved data.
import { sync, savedSlugs } from '../scripts/sync.mjs'

export default async function syncCms(_options, nuxt) {
  if (nuxt.options._prepare || process.env.SKIP_SYNC) return // `nuxt prepare` (pnpm install) shouldn't download images

  const root = nuxt.options.rootDir
  let slugs
  try {
    slugs = (await sync({ root })).projects.map(p => p.slug)
  } catch (e) {
    console.warn(`[sync] ${e.message}. Carrying on with the last saved project data.`)
    slugs = savedSlugs(root)
  }

  const prerender = (nuxt.options.nitro.prerender ||= {})
  prerender.routes = [...(prerender.routes || []), ...slugs.map(s => `/projects/${s}`)]
}
