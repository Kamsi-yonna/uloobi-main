import type { Auth } from '../types/auth'

/**
 * @returns {boolean} Checks if the a variable is set i.e not null/undefined
 */
export const isVarSet = (variable: any): boolean => typeof variable !== 'undefined' && variable !== null

/**
 * @param {any} errObj
 * @returns {string }  Format Error into Human readable string
 */
export const formatError = (errObj: any): string => {
  const validationErrors = errObj.response?.data?.errors // Laravel
  const compositeErrors: string[] = []
  if (errObj.response) {
    if (validationErrors) {
      Object.keys(validationErrors).forEach((key) => {
        compositeErrors.push(...validationErrors[key])
      })
      return compositeErrors.join('\n')
    }
    return errObj.response.data.message
  }
  return errObj
}

export const fullName = (user: Record<string, any> | Auth['user']) => user.last_name && user.last_name !== '-'
  ? `${user.first_name} ${user.last_name}`
  : user.first_name

export const copyText = async (text: string, type: string = 'Text') => {
  if (!import.meta.client)
    return

  try {
    await navigator.clipboard.writeText(text)
    useToastExtended('info').show(`${type} has been copied to clipboard`)
  }
  catch {
    useToastExtended('error').show(`${type} could not be copied`)
  }
}

export const resetAuthBag = () => {
  useAuth().value = {
    user: {},
    accessToken: null,
    isLoggedIn: false
  }
}
