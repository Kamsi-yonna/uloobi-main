/** Turns '/og-image.png' into 'https://yoursite.com/og-image.png' (social networks need the full link). */
export const useAbsoluteUrl = (path: string) => {
  if (/^https?:\/\//.test(path)) return path
  const base = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  return base + (path.startsWith('/') ? path : `/${path}`)
}
