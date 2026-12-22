// Smooth ("slow") scrolling with Lenis, driven by GSAP's ticker so Webflow's
// scroll animations (ScrollTrigger) stay in step with it.
// Tune the feel with `lerp`: lower = slower and floatier, higher = snappier (1 = no smoothing).
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const SMOOTHNESS = .05

export default defineNuxtPlugin((nuxtApp) => {
  const lenis = shallowRef<Lenis | null>(null)

  async function start() {
    // People who ask their system for less motion keep normal scrolling
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return

    // Wait for GSAP and the Webflow runtime (see webflow.client.ts) so both share one clock
    await nuxtApp.$webflowReady

    const instance = new Lenis({ lerp: SMOOTHNESS, smoothWheel: true })
    lenis.value = instance

    const { gsap, ScrollTrigger } = window as any
    if (gsap && ScrollTrigger) {
      instance.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((time: number) => instance.raf(time * 1000))
      gsap.ticker.lagSmoothing(0)
    }
    else {
      const frame = (time: number) => {
        instance.raf(time)
        requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    }
  }

  // Not awaited on purpose: Nuxt runs the app:mounted hooks one after another, and
  // $webflowReady only resolves once the Webflow plugin's own hook has run.
  nuxtApp.hook('app:mounted', () => { void start() })

  // Pages use $lenis.value?.scrollTo(...) for programmatic scrolling
  return { provide: { lenis } }
})
