import type { ErrorOptions } from '~/types'

export enum ErrorKind {
  Application = 'app',
  Fetch = 'fetch',
  Network = 'network'
}

export const useErrorExtended = (error: any, options: ErrorOptions) => {
  const { kind = ErrorKind.Fetch, force = false, routePath } = options

  if (!error && !force)
    return undefined

  if (kind === ErrorKind.Fetch) {
    return createError({
      statusCode: error?.statusCode ?? 404,
      statusMessage: `Page not found: ${routePath}`,
      data: { url: routePath }
    })
  }

  return createError({
    ...useDefault('error'),
    data: { url: routePath }
  })
}
