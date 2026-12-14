import './practice.js'
import { items } from './course.js'
import { loadPyodide } from 'pyodide'
import assert from 'node:assert/strict'
import { rounds } from './rounds.js'
import { narration } from './narration.js'
import { recaps } from './recaps.js'
import { requirements } from './requirements.js'
import { introductions } from './introductions.js'
import { episodes } from './podcasts.js'
import { operators } from './operators.js'
import { statSync } from 'node:fs'

const lessons = items.filter((item) => item.kind === 'Lesson')
for (const episode of episodes) {
  assert.equal(episode.parts.length, 3)
  for (const part of episode.parts) {
    assert.ok(part.text && part.question && part.answer && part.alternative && part.why)
    assert.notEqual(part.answer, part.alternative)
    assert.ok(statSync(`public/voice/${part.id}.mp3`).size > 0)
  }
}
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
py.globals.set('cards', JSON.stringify(operators))
py.runPython(`import json
class Matrix(list):
    def __matmul__(self, other):
        return [[sum(a*b for a,b in zip(row,col)) for col in zip(*other)] for row in self]
for card in json.loads(cards):
    scope = {"A": Matrix([[2]]), "B": Matrix([[3]])}
    setup, _, expr = card["example"].rpartition("\\n")
    exec(setup, scope)
    assert repr(eval(expr, scope)) == card["result"], card["name"]`)
console.log(`Verified ${operators.length} operator cards`)
for (const [index, item] of items.filter((i) => i.kind === 'Lesson').entries()) {
  const [concept, predict, build] = rounds(index)
  py.globals.set('starter', item.starter)
  py.globals.set('lesson_id', item.id)
  py.runPython(`import contextlib, io
with contextlib.redirect_stdout(io.StringIO()):
    scope = {}
    exec(starter,scope)
    assert lesson_id in scope, lesson_id`)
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
