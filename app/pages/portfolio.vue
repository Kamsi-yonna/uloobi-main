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
<section class="section portfolio-grid-section">
<div class="container">
<div class="w-dyn-list">
<div class="portfolio-list w-dyn-items" role="list">
<ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
</div>
<div aria-label="List" class="w-pagination-wrapper portfolio-pagination-block" role="navigation">
<a aria-label="Next Page" class="w-pagination-next portfolio-pagination-btn" href="#"><div class="w-inline-block">Next</div>
<img alt="" class="portfolio-pagination-icon" loading="lazy" src="/assets/images/long-arrow-right.svg"/></a><link href="#" rel="prerender"/>
</div>
</div>
</div>
</section>
</template>

<script setup lang="ts">
const projects = usePortfolioProjects()
const metaDef = useDefault('meta')

useSeoMeta({
  ...metaDef,
  title: 'Portfolio | Ulo Obi Studio',
  ogTitle: 'Portfolio | Ulo Obi Studio',
  description: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see',
  ogDescription: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see'
})
</script>
