<script setup lang="ts">
import type { Project } from '~/data/projects'

// Portfolio grid card. Fed from app/data/projects.ts.
defineProps<{ project: Project }>()
</script>

<template>
  <div class="portfolio-item w-dyn-item" role="listitem">
    <a class="portfolio-card-block w-inline-block" :href="`/projects/${project.slug}`">
      <img
        class="portfolio-card-img"
        :alt="project.name"
        :src="project.image ?? '/assets/images/placeholder.svg'"
      />
      <div class="portfolio-card-overlay-block">
        <h3 class="portfolio-card-title">{{ project.name }}</h3>
        <p :class="['portfolio-card-meta', { 'w-dyn-bind-empty': !project.type }]">{{ project.type }}</p>
        <div class="portfolio-card-btn">View More</div>
      </div>
    </a>
  </div>
</template>
