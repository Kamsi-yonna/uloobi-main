<script setup lang="ts">
import type { Project } from '~/data/projects'

// Home "Featured projects" card. Fed from app/data/projects.ts + app/data/home-featured.ts.
// `ids` are Webflow interaction ids, kept only while the Webflow runtime drives the animations.
const props = defineProps<{
  project: Project
  image?: 'image' | 'thumbnail'
  hidden?: boolean
  nameFirst?: boolean
  ids: { card?: string, wrap: string, img?: string }
}>()

const src = computed(() => props.project[props.image ?? 'image'] ?? props.project.image ?? '/assets/images/placeholder.svg')
</script>

<template>
  <div :class="['home-project-collection-list', 'home-project-bottom-line', { 'util-hide': hidden }, 'w-dyn-list']">
    <div class="home-project-list w-dyn-items" role="list">
      <div class="home-project-item w-dyn-item" role="listitem">
        <a
          :class="['home-project-card', { 'home-project-name-first': nameFirst }, 'w-inline-block']"
          :data-w-id="ids.card"
          :href="`/projects/${project.slug}`"
        >
          <div class="home-project-img-wrap" :data-w-id="ids.wrap">
            <SiteImg class="project-img" sizes="(max-width: 767px) 100vw, 50vw" :data-w-id="ids.img" :alt="project.name" loading="lazy" :src="src" />
          </div>
          <div class="home-project-content-block">
            <div class="home-project-name-text">{{ project.name }}</div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
