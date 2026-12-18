import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8')
const scriptPath = html.match(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/)?.[1]
const cssPath = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)?.[1]
if (!scriptPath || !cssPath) throw new Error('Vite output assets were not found')
const asset = path => readFileSync(resolve(root, 'dist', path.replace(/^\.\//, '')), 'utf8')
const portable = html
  .replace(/<script>if\(location\.protocol==='file:'\)location\.replace\(new URL\('\.\/NEXORA\.html',location\.href\)\)<\/script>/, '')
  .replace(/<script[^>]+src="[^"]+\.js"[^>]*><\/script>/, () => `<script type="module">${asset(scriptPath).replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace(/<link[^>]+href="[^"]+\.css"[^>]*>/, () => `<style>${asset(cssPath)}</style>`)
writeFileSync(resolve(root, 'NEXORA.html'), portable)
console.log('Portable NEXORA.html created')
