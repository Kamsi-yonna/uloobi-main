<script setup lang="ts">
// Page-to-page transition: the page content blurs and fades out, the next page blurs and fades
// in. Only the page content moves: the navbar and footer stay still. Same look as Vue's page-enter / page-leave
// classes (blur, fade, 5px slide, 0.4s), but built for this site: every link here loads a whole
// new page (Webflow's scripts need that), so Vue's router transitions would never run.
//
// HOW STRONG THE BLUR IS: change --pt-blur in app/assets/css/custom/main.css (0 = no blur).
//
//   1. click an internal link -> the content fades out (data-leave on <html>), then the page loads
//   2. the next page starts hidden (a tiny script in <head> sets data-arrive before the first
//      paint) and fades in once the page is ready (data-enter)
//
// It does nothing for: new-tab clicks, downloads, other sites, the same page, the Portfolio
// paging links, the back/forward buttons, and people with "reduce motion" switched on.
// The navbar and footer are left out by `:not(.navbar):not(.footer-section)` in the CSS below
// (4 places). To include them again, change those selectors to `.page-wrapper > *`.
//
// To remove it, delete <PageTransition /> from app/app.vue.
const FLAG = 'uo-arrive'
const LEAVE_MS = 400

let target = ''
let navigated = false
let timer: ReturnType<typeof setTimeout> | undefined

useHead({
  script: [
    {
      key: 'uo-arrive-flag',
      tagPosition: 'head',
      // Reads the flag set by the previous page, then clears it so a reload never replays it.
      innerHTML: `try{if(sessionStorage.getItem('${FLAG}')){document.documentElement.setAttribute('data-arrive','1');sessionStorage.removeItem('${FLAG}')}}catch(e){}`
    }
  ]
})

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const reset = () => {
  clearTimeout(timer)
  navigated = false
  const root = document.documentElement
  root.removeAttribute('data-leave')
  root.removeAttribute('data-arrive')
  root.removeAttribute('data-enter')
}

const navigate = () => {
  if (navigated) {
    return
  }
  navigated = true
  try {
    sessionStorage.setItem(FLAG, '1')
  }
  catch {
    // private mode: the next page just appears
  }
  window.location.assign(target)
  // Still here after 5 s means the navigation never happened: give the page back.
  timer = setTimeout(() => {
    try {
      sessionStorage.removeItem(FLAG)
    }
    catch {
      // ignore
    }
    reset()
  }, 5000)
}

const onClick = (e: MouseEvent) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return
  }
  if (document.documentElement.hasAttribute('data-leave') || reducedMotion()) {
    return
  }

  const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) {
    return
  }

  const url = new URL(link.href, window.location.href)
  if (!/^https?:$/.test(url.protocol) || url.origin !== window.location.origin) {
    return
  }
  const clean = (path: string) => path.replace(/\/+$/, '') || '/' // /about and /about/ are the same page
  if (clean(url.pathname) === clean(window.location.pathname) && url.search === window.location.search) {
    return // same page or a # jump
  }
  if (/\.[a-z0-9]{2,5}$/i.test(url.pathname) && !/\.html?$/i.test(url.pathname)) {
    return // files (pdf, images...)
  }

  e.preventDefault()
  target = url.href
  document.documentElement.setAttribute('data-leave', '1')
  timer = setTimeout(navigate, LEAVE_MS)
}

// Back/forward can bring this page back exactly as it was left, faded out.
const onPageShow = (e: PageTransitionEvent) => {
  if (e.persisted) {
    reset()
  }
}

onMounted(async () => {
  document.addEventListener('click', onClick)
  window.addEventListener('pageshow', onPageShow)

  const root = document.documentElement
  if (!root.hasAttribute('data-arrive')) {
    return
  }
  if (reducedMotion()) {
    reset()
    return
  }

  try {
    await Promise.all([useNuxtApp().$webflowReady, document.fonts?.ready])
  }
  catch {
    // never keep the site hidden because of this
  }
  // two frames so the page has painted its hidden state before it fades in
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.setAttribute('data-enter', '1')
    root.removeAttribute('data-arrive')
    setTimeout(() => root.removeAttribute('data-enter'), 600)
  }))
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClick)
  window.removeEventListener('pageshow', onPageShow)
  clearTimeout(timer)
})
</script>

<template>
  <!-- nothing visible: this component only runs the transition -->
  <span aria-hidden="true" hidden />
</template>

<style>
/* Leaving (every section in .page-wrapper, except the navbar and footer) */
html[data-leave] .page-wrapper > :not(.navbar):not(.footer-section) {
  animation: pt-leave .4s ease forwards;
}

/* Arriving: hidden from the first paint. If scripts never run, CSS shows the page after 3 s. */
html[data-arrive] .page-wrapper > :not(.navbar):not(.footer-section) {
  opacity: 0;
  filter: blur(var(--pt-blur, .75rem));
  transform: translateY(5px);
  animation: pt-enter .4s ease 3s forwards;
}

/* Arriving, page ready: fade in. Nothing is left on the elements once it has finished. */
html[data-enter] .page-wrapper > :not(.navbar):not(.footer-section) {
  animation: pt-enter .4s ease backwards;
}

@keyframes pt-leave {
  from { opacity: 1; filter: blur(0); transform: none; }
  to { opacity: 0; filter: blur(var(--pt-blur, .75rem)); transform: translateY(-5px); }
}
@keyframes pt-enter {
  from { opacity: 0; filter: blur(var(--pt-blur, .75rem)); transform: translateY(5px); }
  to { opacity: 1; filter: blur(0); transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  html[data-arrive] .page-wrapper > :not(.navbar):not(.footer-section) {
    opacity: 1;
    filter: none;
    transform: none;
    animation: none;
  }
}
</style>
