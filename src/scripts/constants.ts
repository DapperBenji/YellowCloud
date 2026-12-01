import { FilterStructure, SettingsMenus } from './types'

// Every chrome.storage.local key owned by YellowCloud
export const getGlobalSettings: string[] = [
   'debug',
   'darkMode',
   'listenerMode',
   'settingsMenus',
   'fullwidthMode',
   'moreActionMenu',
   'disableDiscoverToggle',
   'hideSidebar',
   'hideBranding',
   'displayType',
   'removePreviews',
   'removePlaylists',
   'removeLongTracks',
   'removeUserActivity',
   'removeReposts',
   'tagsArray',
   'filter',
   'hiddenOutline',
   'profileImages',
   'disableUnfollower',
   'discoverModules'
]

export const defaultFilter: FilterStructure = { artists: [], tracks: [] }

export const defaultMenus: SettingsMenus = { hideHeaderMenu: 'off', hideFooterMenu: 'off' }
