import { defineConfig } from 'vite'
import { crx, defineManifest } from '@crxjs/vite-plugin'
import manifest from './manifest.json'

export default defineConfig({
   plugins: [
      crx({
         manifest: defineManifest(manifest)
      })
   ],
   build: {
      outDir: 'dist',
      rollupOptions: {
         output: {
            // Stable file names: the content script loads runtime resources
            // (src/html/*) via chrome.runtime.getURL with fixed paths.
            entryFileNames: '[name].js',
            chunkFileNames: '[name].js',
            assetFileNames: '[name][extname]'
         }
      }
   }
})
