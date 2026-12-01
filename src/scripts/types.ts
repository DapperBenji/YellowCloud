export type SettingState = 'on' | 'off'
export type DisplayType = 'default' | 'list' | 'grid'

export interface KeyVal {
   [key: string]: unknown
}

export interface FilterItem {
   slug: string
   time: number
}

export interface FilterStructure {
   artists: FilterItem[]
   tracks: FilterItem[]
}

export interface SettingsMenus {
   hideHeaderMenu: SettingState
   hideFooterMenu: SettingState
}

export interface MoreActionMenu {
   relatedActionMenu: SettingState
   tagActionMenu: SettingState
   artistActionMenu: SettingState
   trackActionMenu: SettingState
}

export interface DiscoverModules {
   [sectionId: string]: string
}

// Shape of the chrome.storage.local entries owned by YellowCloud
export interface GlobalSettings {
   debug?: SettingState
   darkMode?: SettingState
   listenerMode?: SettingState
   fullwidthMode?: SettingState
   profileImages?: SettingState
   hideSidebar?: SettingState
   hideBranding?: SettingState
   displayType?: DisplayType
   removePreviews?: SettingState
   removePlaylists?: SettingState
   removeLongTracks?: SettingState
   removeUserActivity?: SettingState
   removeReposts?: SettingState
   hiddenOutline?: SettingState
   disableUnfollower?: SettingState
   disableDiscoverToggle?: SettingState
   settingsMenus?: SettingsMenus
   moreActionMenu?: MoreActionMenu
   tagsArray?: string[]
   filter?: FilterStructure
   discoverModules?: DiscoverModules
}

export enum SettingType {
   Default,
   Display
}

export class Setting {
   selector: string
   namespace?: string
   type: SettingType

   constructor(selector: string, namespace?: string, type = SettingType.Default) {
      this.selector = selector
      this.namespace = namespace
      this.type = type
   }

   getElement(index?: number): HTMLInputElement {
      if (this.type === SettingType.Display) {
         const elements = document.querySelectorAll<HTMLInputElement>(this.selector)
         return elements[index ?? 0]
      }
      return document.querySelector<HTMLInputElement>(`#${this.selector}`)!
   }

   getDisplayElements(): HTMLInputElement[] {
      return Array.from(document.querySelectorAll<HTMLInputElement>(this.selector))
   }
}
