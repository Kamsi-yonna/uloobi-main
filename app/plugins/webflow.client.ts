// Stage 1 only: loads Webflow's own scripts so the interactions, nav, tabs and
// accordions work while we rebuild them in Vue/GSAP. Delete this file and
// public/js/ once everything has been rebuilt.
const scripts = [
  '/js/jquery-3.5.1.min.js',
  '/js/webflow.schunk.36b8fb49256177c8.js',
  '/js/webflow.schunk.2a594af7239a478e.js',
  '/js/webflow.951ce1bf.ce15a85dac72e4b7.js',
  '/js/gsap.min.js',
  '/js/SplitText.min.js',
  '/js/ScrollTrigger.min.js'
]

const loadScript = (src: string) => new Promise<void>((resolve, reject) => {
  const el = document.createElement('script')
  el.src = src
  el.async = false
  el.onload = () => resolve()
  el.onerror = () => reject(new Error(`Could not load ${src}`))
  document.body.appendChild(el)
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', async () => {
    for (const src of scripts)
      await loadScript(src)
  })
})
