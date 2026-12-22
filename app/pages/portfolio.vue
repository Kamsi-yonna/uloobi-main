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
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/oakmont-apartments"><img alt="Project image" class="portfolio-card-img" src="/assets/images/final-second-1.jpg"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Oakmont Apartments</h3>
<p class="portfolio-card-meta w-dyn-bind-empty"></p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/project-lewa-iwe-kitchen"><img alt="Project image" class="portfolio-card-img" src="/assets/images/project-lewa-kitchen-2.png"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Project Lewa-Iwe Kitchen</h3>
<p class="portfolio-card-meta">Residential</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/texas-home-renovation"><img alt="Project image" class="portfolio-card-img" src="/assets/images/texas-renovation-5.png"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Texas Home Renovation</h3>
<p class="portfolio-card-meta">Residential</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/the-wine-catcher"><img alt="Project image" class="portfolio-card-img" src="/assets/images/wine-catcher-3.png"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">The Wine Catcher</h3>
<p class="portfolio-card-meta">Commercial</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/project-lewa-iwe-ii"><img alt="Project image" class="portfolio-card-img" src="/assets/images/project-lewaii-4.png"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Project Lewa-Iwe II</h3>
<p class="portfolio-card-meta">Residential</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/project-lewa-iwe"><img alt="Project image" class="portfolio-card-img" src="/assets/images/project-lewa-iwe-4.jpg"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Project Lewa-Iwe</h3>
<p class="portfolio-card-meta">Residential</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/project-elena"><img alt="Project image" class="portfolio-card-img" src="/assets/images/scene-4-1.png"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Project Elena</h3>
<p class="portfolio-card-meta">Residential</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
<div class="portfolio-item w-dyn-item" role="listitem">
<a class="portfolio-card-block w-inline-block" href="/projects/project-rona"><img alt="Project image" class="portfolio-card-img" src="/assets/images/villa1.jpg"/>
<div class="portfolio-card-overlay-block">
<h3 class="portfolio-card-title">Project Rona</h3>
<p class="portfolio-card-meta">Hospitality</p>
<div class="portfolio-card-btn">View More</div>
</div></a>
</div>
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
const metaDef = useDefault('meta')

useSeoMeta({
  ...metaDef,
  title: 'Portfolio | Ulo Obi Studio',
  ogTitle: 'Portfolio | Ulo Obi Studio',
  description: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see',
  ogDescription: 'A selection of homes, workplaces and hospitality spaces. Hover over a project to see its name, and open it to see'
})
</script>
