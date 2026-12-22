<script setup lang="ts">
// Numbered value card: number, title, short paragraph.
//   <SharedCard num="01" title="Purpose" body="Every decision, from floor plan..." />
defineProps<{ num: string, title: string, body: string }>()
</script>

<template>
  <div class="shared-card-block">
    <p class="card-num-text">{{ num }}</p>
    <div>
      <h3 class="card-title-text">{{ title }}</h3>
      <p class="card-body-text">{{ body }}</p>
    </div>
  </div>
</template>
