import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs'
import { narration } from './narration.js'
import { recaps } from './recaps.js'

const [lesson = 'greeting', model = 'aura-2-thalia-en'] = process.argv.slice(2)
const scripts = { ...narration, ...Object.fromEntries(recaps.map(({ id, text }) => [id, text])) }
if (!/^aura-2-[a-z]+-en$/.test(model)) throw new Error('Use an English Aura-2 voice ID.')
if (lesson !== '--all' && !Object.hasOwn(scripts, lesson)) throw new Error('Unknown lesson ID.')

const folder = `.voice/deepgram/${model}`
const selected = Object.entries(scripts)
  .filter(([id]) => lesson === '--all' || id === lesson)
  .map(([id, text]) => {
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 12)
    return { id, text, path: `${folder}/${id}-${hash}.mp3` }
  })
const tracks = selected.filter(({ path }) => !existsSync(path))

if (process.argv.includes('--install')) {
  if (tracks.length) throw new Error('Generate the missing clips before installing.')
  for (const { path } of selected) {
    if (statSync(path).size < 1024) throw new Error(`Incomplete clip: ${path}`)
  }
  for (const { id, path } of selected) copyFileSync(path, `public/voice/${id}.mp3`)
  console.log(`Installed ${selected.length} ${model} clips`)
  process.exit(0)
}

console.log(
  `${tracks.length} new clips, ${tracks.reduce((sum, t) => sum + t.text.length, 0)} characters`,
)
if (!tracks.length || !process.argv.includes('--generate')) process.exit(0)
if (!process.env.DEEPGRAM_API_KEY) throw new Error('Set DEEPGRAM_API_KEY locally before generating.')

mkdirSync(folder, { recursive: true })
const url = new URL('https://api.deepgram.com/v1/speak')
url.search = new URLSearchParams({ model, encoding: 'mp3', bit_rate: '48000' })
async function generate({ text, path }) {
  const response = await fetch(url, {
    method: 'POST',
    redirect: 'error',
    headers: {
      Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
      'Content-Type': 'application/json',
      'Accept-Encoding': 'identity',
    },
    body: JSON.stringify({ text }),
    signal: AbortSignal.timeout(180000),
  })
  if (!response.ok || !response.headers.get('content-type')?.startsWith('audio/')) {
    throw new Error(`Deepgram did not return audio (HTTP ${response.status}). Stopped before ${path}.`)
  }
  const audio = Buffer.from(await response.arrayBuffer())
  if (audio.length < 1024) throw new Error(`Incomplete audio for ${path}`)
  writeFileSync(path, audio, { flag: 'wx' })
  console.log(path)
}

async function worker() {
  while (tracks.length) {
    const track = tracks.shift()
    try {
      await generate(track)
    } catch (error) {
      console.error(`Failed: ${track.id} (${error.cause?.code ?? error.message})`)
      process.exitCode = 1
      if (!error.cause?.code) break
    }
  }
}
await Promise.all(Array.from({ length: 3 }, worker))
