import type { ToastProps } from './useToast'
import type { Pagination } from '~/types'
import type { Auth, AuthOption } from '~/types/auth'

const defaults = {
  empty: {},

  auth: {
    user: {},
    accessToken: null,
    isLoggedIn: false
  } as Auth,

  authOption: {
    preferCookie: false
  } as AuthOption,

  meta: {
    title: 'Ulo Obi Studio | Architecture & Interior Design, Lagos',
    ogTitle: 'Ulo Obi Studio | Architecture & Interior Design',
    description: 'Ulo Obi Studio is an architecture and interior design studio in Lagos, Nigeria. Designing the heart of every space.',
    ogDescription: 'Designing the heart of every space. Architecture and interior design from Lagos, Nigeria.',
    ogImage: 'https://cdn.prod.website-files.com/6af33cb574d003fde31441d8/6af8ff3ed7572e483ec47d6c_OG-light.png',
    twitterCard: 'summary_large_image'
  } as Parameters<typeof useSeoMeta>[0],

  error: {
    statusCode: 418,
    statusMessage: 'Something went wrong',
    message: 'It\'s not you, it\'s us 😌',
    description: 'I\'m a teapot. Sorry, I can\'t make coffee. Have some tea instead! or Maybe be go home'
  } as { statusCode: number, statusMessage: string, message: string, description: string },

  pagination: {
    current_page: 0,
    first_page_url: '',
    from: 0,
    last_page: 0,
    last_page_url: '',
    path: '',
    per_page: 0,
    to: 0,
    total: 0,
    cursor: () => 0
  } as Pagination,

  toastError: {
    bodyClass: 'bg-red-500',
    textClass: 'text-white',
    iconClass: 'text-white',
    progressClass: 'bg-white'
  } as ToastProps
}

type DefaultKeys = keyof typeof defaults

type DefaultValues = typeof defaults

export const useDefault = <K extends DefaultKeys>(defaultName: K): DefaultValues[K] => defaults[defaultName]
