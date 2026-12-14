import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const paths = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((file) => file.isFile() && file.name !== 'sw.js')
  .map((file) => `${file.parentPath}/${file.name}`.replaceAll('\\', '/').slice(4))
  .sort()
const worker = readFileSync('worker.js', 'utf8')
const hash = createHash('sha256').update(worker)
for (const path of paths) hash.update(path).update(readFileSync(`dist${path}`))
writeFileSync(
  'dist/sw.js',
  `const cacheName="pypath-${hash.digest('hex').slice(0, 16)}"
const assets=${JSON.stringify(paths)}
${worker}`,
)
