import type { FetchOptions } from 'ofetch'
import type { WatchSource } from 'vue'
import type { Auth } from '~/types/auth'
import { hash } from 'ohash'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  params?: Record<string, any>
  watch?: WatchSource[] | false
}

interface RequestResult<T> {
  data: Ref<T | null | undefined>
  error: Ref<any>
}

/**
 * The base for useGet, usePost and usePut.
 * Adds the login token, loading state and error toasts to every request.
 */
export const useFetchExtended = async <T>(
  url: string,
  { method = 'GET', params, watch = false }: RequestOptions = {},
  payload: Record<string, any> = {}
): Promise<RequestResult<T>> => {
  const authCookie = useCookie<Auth>('auth_cookie')
  const auth = useAuth()

  const toast = useToast({
    props: { position: 'topEnd', timeout: '1s' }
  })
  const fetchState = useFetchState(url)
  const { baseURL } = useRuntimeConfig().public

  const updateAuth = (value: Auth) => {
    authCookie.value = value
    auth.value = value
  }

  const options = {
    method,
    params,
    baseURL,
    retry: 0,

    // Only fill body if payload exists
    body: lodashIsEmpty(payload)
      ? undefined
      : payload,

    onRequest: ({ options: requestOptions }) => {
      fetchState.value.isWorking = true
      fetchState.value.error = null

      if (auth.value.accessToken)
        requestOptions.headers.set('Authorization', `Bearer ${auth.value.accessToken}`)
    },

    onResponse: ({ response }) => {
      fetchState.value.isWorking = false

      // Failed responses are handled in onResponseError
      if (!response.ok)
        return

      if (url === '/auth/login') {
        updateAuth({
          user: lodashOmit(response._data.user, ['permission_names', 'latest_photos']),
          accessToken: response._data.access_token,
          isLoggedIn: true
        })
      }

      if (url === '/auth/logout')
        updateAuth({ user: {}, accessToken: null, isLoggedIn: false })
    },

    // The request never reached the server
    onRequestError: ({ error }) => {
      fetchState.value.isWorking = false
      fetchState.value.error = error.message

      if (import.meta.client) {
        if (navigator.onLine)
          toast.show(error.message)
        else
          toast.show('You are offline', useDefault('toastError'))
      }
    },

    // The server answered with an error
    onResponseError: ({ response }) => {
      const message = response._data?.message || response.statusText || 'Something went wrong'

      fetchState.value.isWorking = false
      fetchState.value.error = message

      toast.show(message)
    }
  } satisfies FetchOptions<'json', any>

  // While a page or component is being set up, useFetch passes the server's data on to the browser
  const instance = getCurrentInstance()

  if (method === 'GET' && instance && !instance.isMounted) {
    // Nuxt shares requests that have the same key, so the key includes the params
    const key = hash([url, params])

    return useFetch(url, {
      ...options,
      method: 'GET',
      key,
      watch
    } as object) as unknown as Promise<RequestResult<T>>
  }

  // Everything else (button clicks, forms, middleware) is a plain request
  const data = ref<T | null>(null) as Ref<T | null>
  const error = ref<any>(null)

  try {
    data.value = await $fetch<T>(url, options as object) as T
  }
  catch (requestError) {
    error.value = requestError
  }

  return { data, error }
}
