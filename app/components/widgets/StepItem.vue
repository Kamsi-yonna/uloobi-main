<script setup lang="ts">
// Numbered process step: number, title, short paragraph.
//   <StepItem num="01" title="Understand" body="A site visit and..." />
defineProps<{ num: string, title: string, body: string }>()
</script>

<template>
  <div class="step-item">
    <p class="step-num-text">{{ num }}</p>
    <h3 class="step-title-text">{{ title }}</h3>
    <p class="step-body-text">{{ body }}</p>
  </div>
</template>
