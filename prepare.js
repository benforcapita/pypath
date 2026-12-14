import sharp from 'sharp'
import { mkdirSync, copyFileSync } from 'node:fs'

mkdirSync('public/generated', { recursive: true })
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">
<rect width="64" height="64" fill="#007f64"/>
<g transform="translate(12 12)"><defs><g id="snake">
<path fill="currentColor" d="M10 9V7Q10 1 20 1T30 7V14Q30 19 24 19H15Q8 19 8 26V30H7Q1 30 1 21T7 11H21V9Z"/>
<circle cx="16" cy="6" r="2" fill="#005846"/></g></defs>
<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#snake" color="white"/>
<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#snake" color="#ffce47" transform="rotate(180 20 20)"/></g></svg>`
for (const size of [180, 192, 512])
  await sharp(Buffer.from(icon)).resize(size).png().toFile(`public/generated/icon-${size}.png`)
for (const name of [
  'pyodide.js',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
])
  copyFileSync(`node_modules/pyodide/${name}`, `public/generated/${name}`)
copyFileSync('reference.html', 'public/generated/reference.html')
