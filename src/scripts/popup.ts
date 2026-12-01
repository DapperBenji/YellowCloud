import { getLocalStorage, setLocalStorage, match } from './helpers'
import { SettingType, Setting, KeyVal } from './types'
import { GlobalSettings } from './types'

const body = document.getElementById('body')!
const submit = document.getElementById('submit')!

const settings: Setting[] = [
   new Setting('darkMode'),
   new Setting('fullwidthMode'),
   new Setting('listenerMode'),
   new Setting('hideHeaderMenu', 'settingsMenus'),
   new Setting('hideFooterMenu', 'settingsMenus'),
   new Setting('hideSidebar'),
   new Setting('hideBranding'),
   new Setting('profileImages'),
   new Setting('input[name="displayType"]', undefined, SettingType.Display),
   new Setting('removePreviews'),
   new Setting('removePlaylists'),
   new Setting('removeLongTracks'),
   new Setting('removeUserActivity'),
   new Setting('removeReposts'),
   new Setting('relatedActionMenu', 'moreActionMenu'),
   new Setting('tagActionMenu', 'moreActionMenu'),
   new Setting('artistActionMenu', 'moreActionMenu'),
   new Setting('trackActionMenu', 'moreActionMenu'),
   new Setting('hiddenOutline'),
   new Setting('disableUnfollower'),
   new Setting('disableDiscoverToggle')
]

// Populate the popup with the current settings
getLocalStorage((get: GlobalSettings) => {
   const stored = get as KeyVal

   settings.forEach((setting: Setting) => {
      const current: unknown = setting.namespace ?
         (stored[setting.namespace] as KeyVal | undefined)?.[setting.selector] :
         stored[setting.selector]

      match(setting.type)
         .on((x: SettingType) => x === SettingType.Default, () => {
            if (current === 'on') {
               setting.getElement().checked = true
            }
         })
         .on((x: SettingType) => x === SettingType.Display, () => {
            if (get.displayType === 'list') setting.getElement(1).checked = true
            else if (get.displayType === 'grid') setting.getElement(2).checked = true
            else setting.getElement(0).checked = true
         })
   })
})

// Detect dark mode
getLocalStorage(get => {
   if (get.darkMode === 'on') body.setAttribute('darkmode', '')
}, ['darkMode'])

// Store all options in browser storage
submit.addEventListener('click', ()=> {
   const updated: KeyVal = {}

   settings.forEach((setting: Setting) => {
      match(setting.type)
         .on((x: SettingType) => x === SettingType.Default, () => {
            if (setting.namespace) {
               const target = (updated[setting.namespace] as KeyVal | undefined) ?? {}
               target[setting.selector] = setting.getElement().checked ? 'on' : 'off'
               updated[setting.namespace] = target
            } else {
               updated[setting.selector] = setting.getElement().checked ? 'on' : 'off'
            }
         })
         .on((x: SettingType) => x === SettingType.Display, () => {
            setting.getDisplayElements().forEach(elm => {
               if (elm.checked === true) {
                  updated[setting.selector] = elm.value
               }
            })
         })
   })

   setLocalStorage(()=> location.reload(), updated)
})
