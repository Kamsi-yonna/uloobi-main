<script setup lang="ts">
// Shown for wrong links (404) and when something breaks.
const props = defineProps<{ error: { statusCode?: number } }>()

const notFound = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => `${notFound.value ? 'Page not found' : 'Something went wrong'} | Ulo Obi Studio`,
  robots: 'noindex'
})
</script>

<template>
  <NuxtLayout name="default">
    <section class="section">
      <div class="container error-page-block">
        <h1 class="heading-section">
          {{ notFound ? 'This page does not exist.' : 'Something went wrong.' }}
        </h1>
        <p class="text-body error-page-text">
          {{ notFound
            ? 'The link may be old or mistyped. Head back home, or see our work in the portfolio.'
            : 'Something broke on our end. Try again in a moment, or email hello@uloobi.com.' }}
        </p>
        <AppButton text="Back home" to="/" />
      </div>
    </section>
  </NuxtLayout>
</template>
