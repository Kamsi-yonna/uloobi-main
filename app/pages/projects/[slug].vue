<script setup lang="ts">
import { getProject } from '~/data/projects'

// Project detail page, laid out like the Webflow "Projects Template".
// All content comes from app/data/projects.ts.
const route = useRoute()
const project = getProject(String(route.params.slug))

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const heroImage = project.image ?? project.gallery[0] ?? '/assets/images/placeholder.svg'
const description = project.description[0]?.slice(0, 155)
  ?? `${project.name}, a project by Ulo Obi Studio.`

useSeoMeta({
  title: `${project.name} | Ulo Obi Studio`,
  description,
  ogTitle: `${project.name} | Ulo Obi Studio`,
  ogDescription: description,
  ogImage: cloudinaryImg(heroImage, 1200),
})

// Full-view popup (components/modals/ImageLightbox.vue): the hero plus the gallery, no duplicates
const lightboxImages = [...new Set([heroImage, ...project.gallery])]
const lightboxIndex = ref(0)
const lightbox = useModal('ImageLightbox')
function openLightbox(src: string) {
  lightboxIndex.value = Math.max(0, lightboxImages.indexOf(src))
  lightbox.show('ImageLightbox')
}

const meta = [
  { label: 'Location', value: project.location },
  { label: 'Type', value: project.type },
  { label: 'Year', value: project.year },
].filter(m => m.value)
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="page-hero-top">
        <p class="eyebrow-text">Project</p>
        <p class="eyebrow-text">Portfolio</p>
      </div>
      <button type="button" class="img-frame-block img-frame-wide project-zoom" :aria-label="`View ${project!.name} full size`" @click="openLightbox(heroImage)">
        <SiteImg class="img-fill-block" :alt="project!.name" :src="heroImage" />
      </button>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h1 class="heading-section">{{ project!.name }}</h1>
      <div class="project-info-block">
        <div class="project-meta-list">
          <div v-for="m in meta" :key="m.label" class="project-meta-item">
            <p class="text-meta">{{ m.label }}</p>
            <p class="project-value-text">{{ m.value }}</p>
          </div>
        </div>
        <div class="text-body">
          <p v-for="(para, i) in project!.description" :key="i">{{ para }}</p>
          <template v-if="project!.keyElements.length">
            <p>The key elements guiding the design were:</p>
            <ul>
              <li v-for="el in project!.keyElements" :key="el">{{ el }}</li>
            </ul>
          </template>
        </div>
      </div>
    </div>
  </section>

  <section v-if="project!.gallery.length || project!.video" class="section">
    <div class="container">
      <p class="eyebrow-text">Gallery</p>
      <div class="portfolio-list">
        <div v-for="(img, i) in project!.gallery" :key="img" class="portfolio-item">
          <button type="button" class="portfolio-card-block project-zoom" :aria-label="`View image ${i + 1} full size`" @click="openLightbox(img)">
            <SiteImg class="portfolio-card-img" sizes="(max-width: 767px) 100vw, 50vw" :alt="`${project!.name}, image ${i + 1}`" loading="lazy" :src="img" />
          </button>
        </div>
        <div v-if="project!.video" class="portfolio-item">
          <div class="portfolio-card-block">
            <video class="portfolio-card-img" :src="cloudinaryVideo(project!.video)" autoplay loop muted playsinline />
          </div>
        </div>
      </div>
    </div>
  </section>

  <ImageLightbox v-model:index="lightboxIndex" :images="lightboxImages" :alt="project!.name" />
</template>
