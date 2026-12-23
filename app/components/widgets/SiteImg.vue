<script setup lang="ts">
// Use this instead of <img> for project photos. Cloudinary links are compressed and sized
// for the visitor's screen (see composables/useCloudinary.ts); other images show as they are.
// `sizes`: how wide the photo is on the page, e.g. "50vw" for half the screen.
withDefaults(defineProps<{ src: string, sizes?: string }>(), {
  sizes: '100vw'
})
</script>

<template>
  <img :sizes="cloudinarySet(src) && sizes" :src="cloudinaryImg(src, 1400)" :srcset="cloudinarySet(src)">
</template>
