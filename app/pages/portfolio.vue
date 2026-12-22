<template>
<section class="section portfolio-intro-block">
<div class="container">
<p class="eyebrow-text">Portfolio</p>
<h1 class="heading-section">Spaces we have designed.</h1>
<p class="text-body portfolio-intro-text">
            A selection of homes, workplaces and hospitality spaces. Hover over
            a project to see its name, and open it to see more.
          </p>
</div>
</section>
<section ref="grid" class="section portfolio-grid-section">
<div class="container">
<div class="w-dyn-list">
<div class="portfolio-list w-dyn-items" role="list">
<ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
</div>
<div v-if="pages > 1" aria-label="List" class="w-pagination-wrapper portfolio-pagination-block" role="navigation">
<a v-if="page > 1" aria-label="Previous Page" class="w-pagination-previous portfolio-pagination-btn" :href="pageHref(page - 1)" @click.prevent="go(page - 1)"><img alt="" class="portfolio-pagination-icon portfolio-mirror-block" loading="lazy" src="/assets/images/long-arrow-right.svg"/>
<div class="w-inline-block">Previous</div></a>
<a v-if="page < pages" aria-label="Next Page" class="w-pagination-next portfolio-pagination-btn" :href="pageHref(page + 1)" @click.prevent="go(page + 1)"><div class="w-inline-block">Next</div>
<img alt="" class="portfolio-pagination-icon" loading="lazy" src="/assets/images/long-arrow-right.svg"/></a>
</div>
</div>
</div>
</section>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { pages, forPage } = usePortfolioPages()
const grid = ref<HTMLElement | null>(null)
const { $lenis } = useNuxtApp()

// Page 1 is what gets generated, so ?page=N is read after mount (keeps hydration clean)
const page = ref(1)
const projects = computed(() => forPage(page.value))
const clampPage = (n: number) => Math.min(Math.max(Number.isFinite(n) ? n : 1, 1), pages)
const pageHref = (n: number) => (n > 1 ? `/portfolio?page=${n}` : '/portfolio')

onMounted(() => { page.value = clampPage(Number(route.query.page)) })
watch(() => route.query.page, (q) => { page.value = clampPage(Number(q)) }) // browser back / forward

async function go(n: number) {
  if (n < 1 || n > pages) return
  await router.push({ query: n > 1 ? { page: n } : {} })
  await nextTick()
  // Nuxt scrolls to the top after a page change; scroll to the grid once that has happened.
  // Lenis owns scrolling, so ask it (plain smooth scrolling is the fallback).
  setTimeout(() => {
    const lenis = $lenis.value
    if (lenis && grid.value) lenis.scrollTo(grid.value, { offset: -80 })
    else grid.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 120)
}
const metaDef = useDefault('meta')

useSeoMeta({
  ...metaDef,
  title: 'Portfolio | Ulo Obi Studio',
  ogTitle: 'Portfolio | Ulo Obi Studio',
  description: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see',
  ogDescription: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see'
})
</script>
