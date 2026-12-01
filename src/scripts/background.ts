// YellowCloud service worker (Manifest V3 background)
chrome.runtime.onInstalled.addListener(details => {
   if (details.reason === 'install') {
      console.log('YellowCloud installed')
   } else if (details.reason === 'update') {
      console.log(`YellowCloud updated from ${details.previousVersion} to ${chrome.runtime.getManifest().version}`)
   }
})
