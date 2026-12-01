// Packages the Chrome Web Store upload zip from the Vite build output.
// Run "npm run prod" (or "npm run export") before this script.
import { createRequire } from 'node:module'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
const AdmZip = require('adm-zip')

const root = process.cwd()
const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'))
const zip = new AdmZip()

const walk = (dir) => {
   const files = []
   for (const entry of readdirSync(join(root, dir))) {
      const rel = `${dir}/${entry}`
      if (statSync(join(root, rel)).isDirectory()) files.push(...walk(rel))
      else files.push(rel)
   }
   return files
}

// The Vite build output in dist/ is the complete, self-contained extension.
// Files are added at the zip root (without the dist/ prefix).
const distFiles = walk('dist')
if (!distFiles.includes('dist/manifest.json')) {
   throw new Error('dist/manifest.json is missing — run "npm run prod" first')
}
distFiles.forEach(rel => {
   zip.addFile(rel.replace(/^dist\//, ''), readFileSync(join(root, rel)))
})

const zipName = `yellowcloud-${manifest.version}.zip`
zip.writeZip(join(root, zipName))
console.log(`Exported ${zipName} (${zip.getEntries().length} files)`)
