import './practice.js'
import { items } from './course.js'
import { recaps } from './recaps.js'
import { episodes } from './podcasts.js'

const prefix = 'pypath:'
const activities = new Map(items.map((item) => [item.id, item]))
const lessons = new Set(items.filter((item) => item.kind === 'Lesson').map((item) => item.id))
const audio = new Set([...lessons, ...recaps.map((item) => item.id)])
const sets = ['done', 'marks', 'listened', 'days']
const text = (value) => typeof value === 'string'
const list = (value, valid) =>
  Array.isArray(value) && value.every((entry) => text(entry) && valid(entry))

function validEntry(key, value) {
  switch (key) {
    case 'podcasts':
      return (
        !!value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        Object.entries(value).every(
          ([id, n]) =>
            Number.isInteger(n) && n >= 0 && episodes.some((ep) => ep.id === id && n <= ep.parts.length),
        )
      )
    case 'name':
      return text(value) && value.length > 0 && value.length <= 32
    case 'resume':
      return lessons.has(value)
    case 'voice-speed':
      return [0.75, 1, 1.25, 1.5].includes(value)
    case 'done':
    case 'marks':
      return list(value, (id) => activities.has(id))
    case 'days':
      return list(value, (day) => /^\d{4}-\d\d-\d\d$/.test(day) && Number.isFinite(Date.parse(day)))
    case 'listened':
      return list(value, (id) => audio.has(id))
    case 'listening':
      return (
        audio.has(value?.id) &&
        Number.isFinite(value.seconds) &&
        value.seconds >= 0 &&
        typeof value.onlyRecaps === 'boolean' &&
        (!value.onlyRecaps || !lessons.has(value.id))
      )
  }
  const [type, id, ...extra] = key.split(':')
  if (extra.length || !activities.has(id)) return false
  if (type === 'step') return lessons.has(id) && [0, 1, 2].includes(value)
  if (type === 'code' || type === 'notes') return text(value)
  if (type !== 'checks' || !Array.isArray(value)) return false
  const tests = activities.get(id).tests
  return (
    value.length <= tests.length &&
    value.every(
      (result, index) =>
        typeof result?.ok === 'boolean' &&
        text(result.actual) &&
        result.call === tests[index][0] &&
        result.expected === tests[index][1],
    )
  )
}

export function snapshot(storage) {
  const data = {}
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i)
    if (!key.startsWith(prefix)) continue
    const name = key.slice(prefix.length)
    const value = JSON.parse(storage.getItem(key))
    if (validEntry(name, value)) data[name] = value
  }
  return { format: 'pypath-progress', version: 1, savedAt: new Date().toISOString(), data }
}

export function parseBackup(json) {
  const file = JSON.parse(json)
  if (
    file?.format !== 'pypath-progress' ||
    file.version !== 1 ||
    !text(file.savedAt) ||
    !Number.isFinite(Date.parse(file.savedAt)) ||
    !file.data ||
    typeof file.data !== 'object' ||
    Array.isArray(file.data) ||
    !Object.entries(file.data).every(([key, value]) => validEntry(key, value))
  ) {
    throw new Error('Invalid PyPath backup')
  }
  return file
}

export function restore(storage, data, preferBackup) {
  const current = snapshot(storage).data
  const merged = { ...current, ...data }
  if ('podcasts' in merged) {
    merged.podcasts = Object.fromEntries(
      episodes.map(({ id }) => [id, Math.max(current.podcasts?.[id] || 0, data.podcasts?.[id] || 0)]),
    )
  }
  for (const key of sets) merged[key] = [...new Set([...(current[key] || []), ...(data[key] || [])])]
  for (const id of activities.keys()) {
    const code = `code:${id}`,
      checks = `checks:${id}`,
      notes = `notes:${id}`,
      step = `step:${id}`
    if (step in merged) merged[step] = Math.max(current[step] || 0, data[step] || 0)
    if (!preferBackup && current[notes]) merged[notes] = current[notes]
    // A checklist is only valid for the exact draft that produced it.
    if (!preferBackup && code in current) merged[code] = current[code]
    if (merged[code] !== data[code]) merged[checks] = current[checks] || []
    else if (merged[code] !== current[code]) merged[checks] = data[checks] || []
  }
  const written = []
  try {
    for (const [key, value] of Object.entries(merged)) {
      const previous = storage.getItem(prefix + key)
      const next = JSON.stringify(value)
      if (previous === next) continue
      storage.setItem(prefix + key, next)
      written.push([key, previous])
    }
  } catch (error) {
    for (const [key, value] of written.reverse()) {
      if (value === null) storage.removeItem(prefix + key)
      else storage.setItem(prefix + key, value)
    }
    throw error
  }
}
