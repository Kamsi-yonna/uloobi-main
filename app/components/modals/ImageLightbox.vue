<script setup lang="ts">
// Full-view image popup. Same pattern as the template's modals (useModal + Teleport),
// styled with plain CSS because daisyUI is not loaded on this site.
// Open it from a page with: const lightbox = useModal('ImageLightbox'); lightbox.show('ImageLightbox')
const props = defineProps<{
  images: string[]
  alt?: string
}>()

// Which image is showing. The page sets it before opening (v-model:index).
const index = defineModel<number>('index', { default: 0 })

const modal = useModal('ImageLightbox')
const closeBtn = ref<HTMLButtonElement | null>(null)

const count = computed(() => props.images.length)
const src = computed(() => props.images[index.value])
const go = (step: number) => {
  if (count.value > 1)
    index.value = (index.value + step + count.value) % count.value
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') modal.hide()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

// Keyboard controls and a locked page behind it, only while open
watch(() => modal.isVisible, async (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  }
  else {
    window.removeEventListener('keydown', onKey)
  }
})

onBeforeUnmount(() => {
  if (!import.meta.client) return
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modal.isVisible"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      :aria-label="alt ? `${alt}, full view` : 'Image full view'"
      :style="{ zIndex: modal.zIndex }"
      @click.self="modal.hide()"
    >
      <button ref="closeBtn" type="button" class="lightbox-btn lightbox-close" aria-label="Close" @click="modal.hide()">
        &times;
      </button>

      <button v-if="count > 1" type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image" @click="go(-1)">
        &#8592;
      </button>

      <img :key="src" class="lightbox-img" :src="cloudinaryImg(src ?? '', 2560, 'auto:best')" :alt="alt ? `${alt}, image ${index + 1}` : ''" />

      <button v-if="count > 1" type="button" class="lightbox-btn lightbox-next" aria-label="Next image" @click="go(1)">
        &#8594;
      </button>

      <p v-if="count > 1" class="lightbox-count">{{ index + 1 }} / {{ count }}</p>
    </div>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 5rem;
  background: rgba(23, 23, 23, 0.92);
  animation: lightbox-in 0.2s ease-out;
}
.lightbox-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  animation: lightbox-in 0.2s ease-out;
}
.lightbox-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid #e2ddd5;
  background: #fef8ef;
  color: #4c0013;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}
.lightbox-btn:hover,
.lightbox-btn:focus-visible {
  background: #4c0013;
  color: #fef8ef;
}
.lightbox-close { top: 1rem; right: 1rem; font-size: 2rem; }
.lightbox-prev { left: 1rem; top: 50%; transform: translateY(-50%); }
.lightbox-next { right: 1rem; top: 50%; transform: translateY(-50%); }
.lightbox-count {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  color: #fef8ef;
  font-size: 0.875rem;
  letter-spacing: 0.08em;
}
@media (max-width: 767px) {
  .lightbox { padding: 4rem 0.75rem; }
  .lightbox-prev, .lightbox-next { top: auto; bottom: 1rem; transform: none; }
  .lightbox-prev { left: 1rem; }
  .lightbox-next { right: 1rem; }
}
@keyframes lightbox-in { from { opacity: 0; } to { opacity: 1; } }
</style>
