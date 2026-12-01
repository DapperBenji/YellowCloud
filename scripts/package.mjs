// Packages the Chrome Web Store upload zip from the production build output.
// Run "npm run prod" (or "npm run export") before this script.
import { createRequire } from 'node:module'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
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

const addFile = (rel) => {
   if (!existsSync(join(root, rel))) {
      throw new Error(`Missing file: ${rel} — run "npm run prod" first`)
   }
   zip.addFile(rel, readFileSync(join(root, rel)))
}

addFile('manifest.json')
walk('dist').forEach(addFile)
walk('src/html').forEach(addFile)
walk('src/static').forEach(addFile)
addFile('src/css/style.css')
addFile('src/css/popup.css')

const zipName = `yellowcloud-${manifest.version}.zip`
zip.writeZip(join(root, zipName))
console.log(`Exported ${zipName} (${zip.getEntries().length} files)`)
