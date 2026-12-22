<template>
  <!-- Keep the class names exactly as they are: the Webflow hover animation is attached to them -->
  <a
    v-if="variant === 'beige'"
    class="btn-primary-beige w-inline-block"
    :href="to"
  >
    <div class="btn-beige-text-block">
      <div class="btn-text-wrap">
        <div class="btn-beige-text">
          {{ text }}
        </div>
        <div class="btn-beige-text">
          {{ hoverText || text }}
        </div>
      </div>
    </div>
    <div class="beige-button-arrow-wrap">
      <img
        alt=""
        class="btn-nav-cta-block"
        loading="lazy"
        src="/assets/images/long-arrow-right-marron.svg"
      >
    </div>
  </a>

  <a
    v-else
    class="btn-primary w-inline-block"
    :href="to"
  >
    <div class="btn-text-block">
      <div class="btn-text-wrap">
        <div class="btn-text">
          {{ text }}
        </div>
        <div class="btn-text">
          {{ hoverText || text }}
        </div>
      </div>
    </div>
    <div class="btn-arrow-wrap">
      <img
        alt=""
        class="btn-nav-cta-block btn-variant-1"
        loading="lazy"
        src="/assets/images/long-arrow-right.svg"
      >
    </div>
  </a>
</template>

<script setup lang="ts">
// Props
defineProps({
  // Link address
  to: {
    type: String,
    default: '#'
  },

  // Text shown at rest
  text: {
    type: String,
    required: true
  },

  // Text that slides in on hover. Leave empty to repeat `text`
  hoverText: {
    type: String,
    default: ''
  },

  // 'default' is the maroon button, 'beige' is the footer one
  variant: {
    type: String as PropType<'default' | 'beige'>,
    default: 'default'
  }
})
</script>
