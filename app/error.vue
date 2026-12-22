<template>
  <div
    class="relative container mx-auto h-full min-h-screen space-y-4 px-4 py-20 pt-5"
  >
    <div>
      <div class="text-4xl font-bold">
        {{ error.statusCode }} - Error Page - Nuxt4:SSR:Boilerplate
      </div>
      <div class="text-2xl leading-none text-gray-700">
        {{ error.statusMessage }}
      </div>
    </div>

    <div class="mt-[50%] flex space-x-2">
      <NuxtLink class="btn text-white btn-primary btn-sm" to="/">
        Home
      </NuxtLink>
      <button
        class="btn text-white btn-sm btn-success"
        @click="handleClearError"
      >
        Clear Error
      </button>
      <button
        class="btn text-white btn-secondary btn-sm"
        @click="clearError({ redirect: '/unknown-page' })"
      >
        Unknown Page
      </button>
    </div>

    <div class="flex items-center space-x-1">
      <span>Error Details</span>
      <span class="badge badge-sm badge-accent">from-server</span>
      <span>:</span>
    </div>
    <div class="mockup-code">
      <pre>{{ error }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  error: {
    default: () => new Error('An error message'),
    type: Object
  }
})

const handleClearError = () => clearError({ redirect: '/' })
</script>
