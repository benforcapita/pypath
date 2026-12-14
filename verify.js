import './practice.js'
import { items } from './course.js'
import { loadPyodide } from 'pyodide'
import assert from 'node:assert/strict'
import { rounds } from './rounds.js'
import { narration } from './narration.js'
import { recaps } from './recaps.js'
import { requirements } from './requirements.js'
import { introductions } from './introductions.js'
import { statSync } from 'node:fs'

const lessons = items.filter((item) => item.kind === 'Lesson')
for (const lesson of lessons) {
  const [goal, why] = introductions[lesson.id] || []
  assert.ok(goal && why && lesson.theory && lesson.example, `Incomplete introduction: ${lesson.id}`)
}
assert.equal(recaps.length, new Set(lessons.map((l) => l.topic)).size)
assert.equal(new Set([...lessons, ...recaps].map((t) => t.id)).size, lessons.length + recaps.length)
for (const lesson of [...lessons, ...recaps]) {
  assert.ok(narration[lesson.id] || lesson.text, `Missing transcript: ${lesson.title}`)
  assert.ok(statSync(`public/voice/${lesson.id}.mp3`).size > 0, `Missing audio: ${lesson.title}`)
}
console.log(
  `Found ${lessons.length} narrated lessons and ${recaps.length} audio recaps with transcripts`,
)
const py = await loadPyodide()
for (const [index, item] of items.filter((i) => i.kind === 'Lesson').entries()) {
  const [concept, predict, build] = rounds(index)
  for (const q of [concept, predict]) assert.equal(new Set(q.options).size, q.options.length)
  py.globals.set('snippet', predict.code)
  const result = py.runPython(`import contextlib, io
with contextlib.redirect_stdout(io.StringIO()) as output:
    answer=eval(snippet)
output.getvalue().strip() or str(answer)`)
  assert.equal(result, build.result, item.title)
}
assert.equal(new Set(items.map((i) => i.id)).size, items.length)
let count = 0
for (const item of items) {
  assert.equal(requirements[item.id]?.length, item.tests.length, `Checklist mismatch: ${item.id}`)
  assert.ok(
    requirements[item.id].every((label) => label.trim()),
    `Empty requirement: ${item.id}`,
  )
  py.globals.set('solution', item.solution)
  py.runPython(`import io, contextlib
scope = {"__name__":"__main__"}
with contextlib.redirect_stdout(io.StringIO()) as out:
    exec(solution, scope)`)
  for (const [expr, target] of item.tests) {
    py.globals.set('expr', expr)
    py.globals.set('target', target)
    assert.ok(
      py.runPython(`a = out.getvalue().rstrip("\\n") if expr == "printed output" else eval(expr,scope)
b = eval(target)
a == b and type(a) == type(b)`),
      expr,
    )
    count++
  }
}
console.log(`${items.length} solutions passed ${count} checks`)
