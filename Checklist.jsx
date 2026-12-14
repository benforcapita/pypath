import React from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { requirements } from './requirements.js'
import './checklist.css'

export function Checklist({ item, checks, onEdit }) {
  const passed = checks.filter((r) => r.ok).length
  return (
    <section className="checklist" aria-label="Task checklist">
      <div className="row">
        <h4>Task checklist</h4>
        <strong aria-live="polite">
          {passed} / {item.tests.length} passed
        </strong>
      </div>
      <div className="meter">
        <i style={{ width: `${(100 * passed) / item.tests.length}%` }} />
      </div>
      {item.tests.map(([call, expected], i) => {
        const result = checks[i]
        const state = !result ? 'Pending' : result.ok ? 'Passed' : 'Failed'
        return (
          <details key={call} className={state}>
            <summary>
              <span className="boxCheck" role="img" aria-label={state}>
                {result && (result.ok ? <Check /> : <X />)}
              </span>
              <span>{requirements[item.id][i]}</span>
              <ChevronDown />
            </summary>
            <pre>
              {call}
              {'\n'}Expected: {expected}
              {result && `\nReceived: ${result.actual}`}
            </pre>
          </details>
        )
      })}
      <button onClick={onEdit}>{checks.length ? 'Back to code' : 'Go to editor'}</button>
    </section>
  )
}

export function LessonSteps({ completed }) {
  return (
    <ol className="lessonSteps" aria-label="Lesson checklist">
      {['Concept', 'Predict', 'Rebuild'].map((label, i) => (
        <li
          key={label}
          aria-current={completed === i ? 'step' : undefined}
          className={completed > i ? 'Passed' : ''}
        >
          <span
            className="boxCheck"
            role="img"
            aria-label={completed > i ? 'Passed' : completed === i ? 'Current' : 'Pending'}
          >
            {completed > i && <Check />}
          </span>
          {label}
        </li>
      ))}
    </ol>
  )
}
