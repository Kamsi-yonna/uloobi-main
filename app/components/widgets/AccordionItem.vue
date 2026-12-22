<script setup lang="ts">
// Question and answer dropdown. Markup, classes and ids match the Webflow export so the
// Webflow runtime still opens and closes it. `n` builds the w-dropdown-toggle-N / list-N ids
// and must be unique on the page. Webflow's `data-w-id` is passed straight through
// (it lands on the root element).
//
//   <AccordionItem :n="4" question="Which projects do you take on?" answer="We design..." />
//   <AccordionItem :n="5" question="...">answer with <a href="/contact">markup</a></AccordionItem>
//
// `home` is the Home page "Our services" look (h5, plus icon, large light answer text).
// `top` adds the extra home-top-block class the first Home item carries.
// `defaultOpen` opens the item when the page loads (the others stay closed and behave as usual).
const props = withDefaults(defineProps<{
  n: number
  question: string
  answer?: string
  home?: boolean
  top?: boolean
  defaultOpen?: boolean
}>(), { answer: '' })

const toggle = ref<HTMLElement | null>(null)

// The Webflow runtime owns the open/close state, so open it the way a visitor would:
// wait until Webflow has started, then send the same event its toggle listens for.
onMounted(async () => {
  if (!props.defaultOpen) return
  await useNuxtApp().$webflowReady
  toggle.value?.dispatchEvent(new MouseEvent('ontouchstart' in window ? 'click' : 'mouseup', { bubbles: true, cancelable: true, view: window }))
})
</script>

<template>
  <div class="acc-item w-dropdown" data-delay="0" data-hover="false">
    <div
      ref="toggle"
      :aria-controls="`w-dropdown-list-${n}`"
      aria-expanded="false"
      aria-haspopup="menu"
      :class="['acc-question-block', { 'home-top-block': top }, 'w-dropdown-toggle']"
      :id="`w-dropdown-toggle-${n}`"
      role="button"
      tabindex="0"
    >
      <div class="acc-question-inner">
        <component :is="home ? 'h5' : 'h3'" :class="['acc-question-text', { 'services-question-text': !home }]">{{ question }}</component>
      </div>
      <img
        alt="Faq Plus"
        :class="['acc-plus-icon', { 'services-arrow-icon': !home }]"
        loading="lazy"
        :src="home ? '/assets/images/faq-plus.svg' : '/assets/images/long-arrow-right-marron.svg'"
      />
    </div>
    <nav :aria-labelledby="`w-dropdown-toggle-${n}`" class="acc-answer-wrap w-dropdown-list" :id="`w-dropdown-list-${n}`">
      <div class="acc-answer-block">
        <p :class="home ? 'text-body-large text-color-light' : 'text-body'"><slot>{{ answer }}</slot></p>
      </div>
    </nav>
  </div>
</template>
