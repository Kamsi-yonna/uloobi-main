import type { WatchSource } from 'vue'

export const useGet = <T>(url: string, params: Record<string, any> = {}, watch: WatchSource[] | false = false) =>
  useFetchExtended<T>(url, { method: 'GET', params, watch })
