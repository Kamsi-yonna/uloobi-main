<template>
  <!-- Extra attributes, such as data-w-id, land on this <a> automatically.
       Keep passing data-w-id: the Webflow hover animation finds the link by it -->
  <a
    class="nav-link w-inline-block"
    :href="to"
  >
    <div :class="textClass">
      <slot>{{ text }}</slot>
    </div>
    <div :class="textClass">
      <slot>{{ text }}</slot>
    </div>
  </a>
</template>

<script setup lang="ts">
// Props
const props = defineProps({
  // Link address
  to: {
    type: String,
    default: '#'
  },

  // Label. For anything more than plain text, put it between the tags instead
  text: {
    type: String,
    default: ''
  },

  // 'nav' is the navbar link, 'footer' is the one in the footer columns
  variant: {
    type: String as PropType<'nav' | 'footer'>,
    default: 'nav'
  }
})

// Computed values
const textClass = computed(() => props.variant === 'footer' ? 'footer-link-text' : 'nav-text')
</script>
