<script setup lang="ts">
// First-visit intro. The Ụ Ó monogram (your favicon) sits on a crimson screen, Ụ slides left,
// "l" and "ọ" arrive in the gap, "b" and "ì" fade in, then the screen lifts to show the site.
//
// - The animation is plain CSS, so it starts on the first paint, before any script has loaded.
// - It plays once per browser session. A tiny script in <head> hides it on repeat visits
//   before anything is painted, so there is no flash.
// - The screen lifts when the logo has finished AND the page is ready (Webflow scripts started,
//   fonts loaded), whichever is later. If scripts never run, CSS lifts it by itself at ~4.5 s.
// - People with "reduce motion" switched on never see it.
//
// To remove it, delete <PageLoader /> from app/app.vue.
// To see it again while testing: open a new private window, or clear this site's session storage.
const FLAG = 'uo-intro'
// ms after first paint when the logo has finished drawing (matches the CSS timings below)
const LOGO_DONE_MS = 1900

const show = ref(true)
const lifting = ref(false)

useHead({
  script: [
    {
      key: 'uo-intro-skip',
      tagPosition: 'head',
      innerHTML: `try{if(sessionStorage.getItem('${FLAG}'))document.documentElement.setAttribute('data-intro','skip')}catch(e){}`
    }
  ]
})

const unlockScroll = () => {
  document.documentElement.style.removeProperty('overflow')
}

const lift = () => {
  if (lifting.value) {
    return
  }
  lifting.value = true
  try {
    sessionStorage.setItem(FLAG, '1')
  }
  catch {
    // private mode: it just plays again next time
  }
}

const onAnimationEnd = (e: AnimationEvent) => {
  if (e.target !== e.currentTarget || !e.animationName.startsWith('pl-lift')) {
    return
  }
  unlockScroll()
  show.value = false
}

onMounted(async () => {
  const root = document.documentElement
  if (root.dataset.intro === 'skip' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show.value = false
    return
  }

  root.style.overflow = 'hidden' // keep the page still behind the screen
  const nuxtApp = useNuxtApp()
  const firstPaint = performance.getEntriesByName('first-paint')[0]?.startTime ?? 0
  try {
    await Promise.all([nuxtApp.$webflowReady, document.fonts?.ready])
  }
  catch {
    // never block the site on this
  }
  setTimeout(lift, Math.max(0, firstPaint + LOGO_DONE_MS - performance.now()))
})

onBeforeUnmount(unlockScroll)
</script>

<template>
  <div v-if="show" aria-hidden="true" class="page-loader" :class="{ 'is-lifting': lifting }" @animationend="onAnimationEnd">
    <!-- Letter shapes are cut from the real wordmark, so the finished logo matches it exactly. -->
    <svg class="page-loader-logo" fill="currentColor" focusable="false" viewBox="0 0 268.3 104" xmlns="http://www.w3.org/2000/svg">
      <g class="pl-group">
        <g class="pl-ltr pl-u">
          <path d="M6.40332 24.3843H17.7915V62.9663C17.7915 66.2896 18.0752 68.6401 18.6426 70.0181C19.237 71.396 20.1961 72.5037 21.52 73.3413C22.8709 74.1519 24.492 74.5571 26.3833 74.5571C28.3827 74.5571 30.0983 74.0978 31.5303 73.1792C32.9893 72.2606 33.9889 71.0988 34.5293 69.6938C35.0967 68.2619 35.3804 65.5465 35.3804 61.5479V24.3843H46.7686V59.9268C46.7686 65.9248 46.4308 70.0856 45.7554 72.4092C45.0799 74.7327 43.783 76.9753 41.8647 79.1367C39.9735 81.2982 37.785 82.9058 35.2993 83.9595C32.8136 84.9862 29.9227 85.4995 26.6265 85.4995C22.3035 85.4995 18.5345 84.5133 15.3193 82.541C12.1312 80.5417 9.84814 78.056 8.47021 75.084C7.09229 72.085 6.40332 67.0326 6.40332 59.9268V24.3843Z" />
          <path d="M26.3511 87.728C28.0649 87.728 29.5283 88.3345 30.7412 89.5474C31.9541 90.7339 32.5605 92.1841 32.5605 93.8979C32.5605 95.6118 31.9541 97.0752 30.7412 98.2881C29.5283 99.501 28.0649 100.107 26.3511 100.107C24.6372 100.107 23.1738 99.501 21.9609 98.2881C20.748 97.0752 20.1416 95.6118 20.1416 93.8979C20.1416 92.1841 20.748 90.7339 21.9609 89.5474C23.1738 88.3345 24.6372 87.728 26.3511 87.728Z" />
        </g>
        <g class="pl-ltr pl-l">
          <path d="M52.6094 22.8848H63.6733V84H52.6094V22.8848Z" />
        </g>
        <g class="pl-ltr pl-o-low">
          <path d="M89.4536 38.7715C93.6144 38.7715 97.5185 39.8117 101.166 41.8921C104.84 43.9725 107.704 46.7959 109.758 50.3623C111.811 53.9287 112.838 57.7788 112.838 61.9126C112.838 66.0734 111.798 69.964 109.717 73.5845C107.664 77.2049 104.854 80.0418 101.288 82.0952C97.7212 84.1216 93.79 85.1348 89.4941 85.1348C83.1718 85.1348 77.7682 82.8923 73.2832 78.4072C68.8252 73.8952 66.5962 68.424 66.5962 61.9937C66.5962 55.104 69.1224 49.3626 74.1748 44.7695C78.6058 40.7708 83.6987 38.7715 89.4536 38.7715Z M89.6157 49.187C86.1844 49.187 83.3204 50.3893 81.0239 52.7939C78.7544 55.1716 77.6196 58.2246 77.6196 61.9531C77.6196 65.7897 78.7408 68.8968 80.9834 71.2744C83.2529 73.652 86.1168 74.8408 89.5752 74.8408C93.0335 74.8408 95.9109 73.6385 98.2075 71.2339C100.504 68.8293 101.652 65.7357 101.652 61.9531C101.652 58.1706 100.518 55.104 98.248 52.7534C96.0055 50.3758 93.1281 49.187 89.6157 49.187Z" />
          <path d="M89.3511 87.728C91.0649 87.728 92.5283 88.3345 93.7412 89.5474C94.9541 90.7339 95.5605 92.1841 95.5605 93.8979C95.5605 95.6118 94.9541 97.0752 93.7412 98.2881C92.5283 99.501 91.0649 100.107 89.3511 100.107C87.6372 100.107 86.1738 99.501 84.9609 98.2881C83.748 97.0752 83.1416 95.6118 83.1416 93.8979C83.1416 92.1841 83.748 90.7339 84.9609 89.5474C86.1738 88.3345 87.6372 87.728 89.3511 87.728Z" />
        </g>
        <g class="pl-ltr pl-o-up">
          <path d="M164.601 22.8848C173.031 22.8848 180.272 25.9378 186.324 32.0439C192.403 38.1501 195.442 45.5936 195.442 54.3745C195.442 63.0744 192.443 70.4369 186.445 76.4619C180.474 82.487 173.22 85.4995 164.682 85.4995C155.739 85.4995 148.309 82.4059 142.392 76.2188C136.475 70.0316 133.517 62.6826 133.517 54.1719C133.517 48.471 134.894 43.2295 137.65 38.4473C140.406 33.665 144.189 29.8825 148.998 27.0996C153.834 24.2897 159.035 22.8848 164.601 22.8848Z M164.479 33.9893C158.968 33.9893 154.334 35.9076 150.579 39.7441C146.823 43.5807 144.945 48.4575 144.945 54.3745C144.945 60.967 147.309 66.1815 152.038 70.0181C155.712 73.0171 159.927 74.5166 164.682 74.5166C170.059 74.5166 174.638 72.5713 178.421 68.6807C182.203 64.79 184.095 59.9943 184.095 54.2935C184.095 48.6196 182.19 43.8239 178.38 39.9062C174.571 35.9616 169.937 33.9893 164.479 33.9893Z M166.425 3.87744H179.515L164.682 19.7642H156.739L166.425 3.87744Z" />
        </g>
        <g class="pl-ltr pl-b">
          <path d="M210.929 22.8848V44.7695C212.928 42.7702 215.089 41.2707 217.413 40.271C219.737 39.2713 222.222 38.7715 224.87 38.7715C230.625 38.7715 235.515 40.9465 239.541 45.2964C243.567 49.6463 245.579 55.2256 245.579 62.0342C245.579 68.5996 243.499 74.0978 239.338 78.5288C235.177 82.9328 230.247 85.1348 224.546 85.1348C222.006 85.1348 219.642 84.689 217.454 83.7974C215.265 82.8787 213.09 81.3927 210.929 79.3394V84H199.946V22.8848H210.929Z M222.56 48.9844C219.075 48.9844 216.184 50.1732 213.887 52.5508C211.591 54.9284 210.442 58.0355 210.442 61.8721C210.442 65.7897 211.591 68.9644 213.887 71.396C216.184 73.8006 219.075 75.0029 222.56 75.0029C225.937 75.0029 228.774 73.7736 231.071 71.3149C233.394 68.8563 234.556 65.7222 234.556 61.9126C234.556 58.13 233.421 55.0365 231.152 52.6318C228.882 50.2002 226.018 48.9844 222.56 48.9844Z" />
        </g>
        <g class="pl-ltr pl-i">
          <path d="M248.543 39.9062H259.647V84H248.543V39.9062Z M252.19 15.9546L261.876 31.8413H253.933L239.1 15.9546H252.19Z" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style>
.page-loader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #4c0013;
  color: #fef8ef;
  /* Safety net: if scripts never run, the screen still lifts by itself */
  animation: pl-lift-failsafe .7s cubic-bezier(.76, 0, .24, 1) 4.5s forwards;
}
.page-loader.is-lifting {
  animation: pl-lift .7s cubic-bezier(.76, 0, .24, 1) forwards;
}
html[data-intro="skip"] .page-loader {
  display: none;
}

/* One size rule for every screen: the logo scales with the width, but never past 80% of it
   or 36% of the height (short landscape phones). */
.page-loader-logo {
  display: block;
  width: clamp(230px, 38vw, 480px);
  max-width: 80vw;
  max-height: 36vh;
  height: auto;
  overflow: visible;
}

@media (max-width: 600px) {
  .page-loader-logo { width: 68vw; }
}

/* Offsets are in logo units (the SVG scales), so the motion looks the same at every size.
   Ụ starts 74.7 units right of its final spot, tucked beside Ó like the favicon. */
.pl-ltr { opacity: 0; }

.pl-group { animation: pl-drift .65s cubic-bezier(.65, 0, .2, 1) .5s both; }

.pl-u {
  animation:
    pl-fade .4s ease-out 0s both,
    pl-u-slide .65s cubic-bezier(.65, 0, .2, 1) .5s both;
}
.pl-o-up { animation: pl-fade .4s ease-out 0s both; }

.pl-l {
  animation:
    pl-fade .25s linear .92s both,
    pl-trail .6s cubic-bezier(.2, .8, .2, 1) .62s both;
}
.pl-o-low {
  animation:
    pl-fade .25s linear 1s both,
    pl-trail .6s cubic-bezier(.2, .8, .2, 1) .7s both;
}

.pl-b { animation: pl-fade .35s ease-out 1.2s both; }
.pl-i { animation: pl-fade .35s ease-out 1.3s both; }

@keyframes pl-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pl-u-slide { from { transform: translateX(74.7px); } to { transform: translateX(0); } }
@keyframes pl-trail { from { transform: translateX(22px); } to { transform: translateX(0); } }
@keyframes pl-drift { from { transform: translateX(-4.1px); } to { transform: translateX(0); } }
@keyframes pl-lift { to { transform: translateY(-100%); } }
@keyframes pl-lift-failsafe { to { transform: translateY(-100%); } }

@media (prefers-reduced-motion: reduce) {
  .page-loader { display: none; }
}
</style>
