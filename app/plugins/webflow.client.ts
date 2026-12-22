// Stage 1 only: loads Webflow's own scripts so the interactions, nav, tabs and
// accordions work while we rebuild them in Vue/GSAP. Delete this file and
// public/js/ once everything has been rebuilt.
//
// `$webflowReady` resolves once Webflow and its interactions have started, so a component
// can wait for it before talking to the Webflow runtime (see AccordionItem `defaultOpen`).
// GSAP and its plugins must load BEFORE the Webflow runtime: Webflow's interactions look for
// ScrollTrigger when they start, and without it the scroll fade-ins never run.
const scripts = [
  '/js/jquery-3.5.1.min.js',
  '/js/gsap.min.js',
  '/js/SplitText.min.js',
  '/js/ScrollTrigger.min.js',
  '/js/webflow.schunk.36b8fb49256177c8.js',
  '/js/webflow.schunk.2a594af7239a478e.js',
  '/js/webflow.951ce1bf.ce15a85dac72e4b7.js'
]

const loadScript = (src: string) => new Promise<void>((resolve, reject) => {
  const el = document.createElement('script')
  el.src = src
  el.async = false
  el.onload = () => resolve()
  el.onerror = () => reject(new Error(`Could not load ${src}`))
  document.body.appendChild(el)
})

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

async function waitUntil(test: () => boolean, timeout: number) {
  for (let t = 0; t < timeout && !test(); t += 50)
    await wait(50)
}

export default defineNuxtPlugin((nuxtApp) => {
  let markReady!: () => void
  const webflowReady = new Promise<void>((resolve) => { markReady = resolve })

  nuxtApp.hook('app:mounted', async () => {
    try {
      for (const src of scripts)
        await loadScript(src)
      const webflow = (window as any).Webflow
      if (webflow?.push)
        await Promise.race([new Promise<void>(resolve => webflow.push(resolve)), wait(3000)])
      await waitUntil(() => document.documentElement.classList.contains('w-mod-ix3'), 2000)
    } finally {
      markReady() // even if something failed, don't leave components waiting
    }
  })

  return { provide: { webflowReady } }
})
