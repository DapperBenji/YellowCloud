import { GlobalSettings, KeyVal } from './types'
import { getGlobalSettings } from './constants'

// Chainable match helper: match(x).on(pred, fn).otherwise(fn)
export interface MatchChain {
   on(pred: (x: never) => boolean, fn: (x: never) => unknown): MatchChain
   otherwise(fn: (x: never) => unknown): unknown
}

export const matched = (value: unknown): MatchChain => ({
   on: () => matched(value),
   otherwise: () => value
})

export const match = (value: unknown): MatchChain => ({
   on: (pred, fn) => (pred(value as never) ? matched(fn(value as never)) : match(value)),
   otherwise: fn => fn(value as never)
})

// Insert Element node after a reference node
export const insertAfter = (newNode: HTMLElement, referenceNode: HTMLElement): void => {
   referenceNode.parentNode!.insertBefore(newNode, referenceNode.nextSibling)
}

// Fetching data from local browser storage
export const getLocalStorage = (callback: (settings: GlobalSettings) => void, keys?: string[]): void => {
   chrome.storage.local.get(keys || getGlobalSettings, callback)
}

// Sending data to local browser storage
export const setLocalStorage = (callback: (() => void) | null, settings: KeyVal): void => {
   chrome.storage.local.set(settings, () => {
      if (chrome.runtime.lastError) alert('Error settings:\n\n' + chrome.runtime.lastError)
      else if (callback) callback()
   })
}

// Factory resets all YellowCloud created local browser storage
export const resetLocalStorage = (callback: () => void): void => {
   chrome.storage.local.remove(getGlobalSettings, callback)
}

// Fetches browser cookie data by cookie name
export const getCookie = (cookieName: string): string => {
   const name = `${cookieName}=`
   const cookies = document.cookie.split(';')
   const cookiesLength = cookies.length

   for (let i = 0; i < cookiesLength; i++) {
      let cookie = cookies[i]
      while (cookie.charAt(0) == ' ') cookie = cookie.substring(1)
      if (cookie.indexOf(name) == 0) return cookie.substring(name.length, cookie.length)
   }
   return ''
}
