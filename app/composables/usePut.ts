export const usePut = <T>(url: string, payload: Record<string, any> = {}) =>
  useFetchExtended<T>(url, { method: 'PUT' }, payload)
