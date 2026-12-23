<script setup lang="ts">
// A form that Netlify stores and emails to the studio. Used on the Contact page.
//
// IMPORTANT: Netlify learns which forms and fields exist from public/__forms.html. If you add,
// rename or remove a field here, change it there too, or its answers will not be saved.
//
// - Fields named `name` and `email` should keep those names: pressing Reply on the notification
//   email writes to the address in `email`.
// - Netlify only receives forms on the live site, so a send from localhost is never stored.
// - After sending, a toast says what happened. A sent form is cleared, a failed one keeps its answers.
// - Don't put this inside a `.w-form` block: Webflow's script would take the form over.
const props = defineProps<{
  name: string // must match a form name in public/__forms.html
  subject: string // subject of the notification email, followed by the sender's name
}>()

const EMAIL = 'hello@uloobi.com'

// The toast texts
const MESSAGES = {
  success: 'Got it! We\'ll review your brief shortly.',
  server: `Something broke on our end. Try again, or email ${EMAIL}.`,
  general: 'Something went wrong. Give it another shot.',
  fileSize: `That file is over 7 MB. Pick a smaller one, or email it to ${EMAIL}.`
}

// Netlify refuses anything over 8 MB in total, so stop a little before that
const MAX_UPLOAD_MB = 7

const sending = ref(false)

const successToast = useToastExtended('success', {
  queue: false,
  props: {
    bodyClass: 'bg-[#fef8ef] border border-solid border-[#4c0013]',
    textClass: 'text-[#4c0013]',
    iconClass: 'text-[#4c0013]',
    progressClass: 'bg-[#4c0013]'
  }
})
const errorToast = useToastExtended('error', {
  queue: false,
  props: { timeout: '8s' }
})

// Netlify answered, but refused the form
class ServerError extends Error {}

const collect = (form: HTMLFormElement) => {
  const raw = new FormData(form)
  const data = new FormData()
  for (const key of new Set(raw.keys())) {
    const values = raw.getAll(key)
    const first = values[0]!
    if (first instanceof File) {
      if (first.size) { // skip the upload field when nothing was chosen
        data.append(key, first)
      }
    }
    else {
      data.append(key, values.join(', ')) // several ticked boxes become one answer
    }
  }
  data.set('subject', `${props.subject}: ${raw.get('name')}`)
  return data
}

const submit = async (e: Event) => {
  if (sending.value) {
    return
  }

  const form = e.target as HTMLFormElement
  const data = collect(form)
  const uploads = [
    ...data.values()
  ].filter(v => v instanceof File)
  if (uploads.reduce((total, file) => total + file.size, 0) > MAX_UPLOAD_MB * 1024 * 1024) {
    errorToast.show(MESSAGES.fileSize)
    return
  }

  sending.value = true
  try {
    const response = await fetch('/__forms.html', {
      method: 'POST',
      body: data,
      signal: AbortSignal.timeout(45000)
    })
    if (!response.ok) {
      throw new ServerError(`Form not accepted (${response.status})`)
    }
    successToast.show(MESSAGES.success)
    form.reset()
  }
  catch (err) {
    console.error(err)
    errorToast.show(err instanceof ServerError
      ? MESSAGES.server
      : MESSAGES.general)
  }
  finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="contact-form-wrapper">
    <form class="contact-form-block" :name="name" @submit.prevent="submit">
      <input name="form-name" type="hidden" :value="name">
      <!-- Spam trap: people never see it, bots fill it in and Netlify drops the message -->
      <p hidden>
        <label>Leave this empty <input autocomplete="off" name="bot-field" tabindex="-1"></label>
      </p>
      <slot />
      <input class="contact-submit-btn w-button" :disabled="sending" type="submit" :value="sending ? 'Please wait...' : 'Start a project'">
    </form>
  </div>
</template>
