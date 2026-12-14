import React, { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  CodeXml,
  BookOpen,
  Play,
  Star,
  Trophy,
  X,
  Zap,
} from 'lucide-react'
import { rounds } from './rounds'
import { Install } from './Install'
import { VoiceLesson } from './VoiceLesson'
import { LessonSteps } from './Checklist'
import { OperatorButton } from './Operators.jsx'
import { introductions } from './introductions'

export function LessonGoal({ item }) {
  const [goal, why] = introductions[item.id]
  return (
    <div className="lessonGoal">
      <strong>What you'll learn</strong>
      <p>{goal}</p>
      <strong>Why it matters</strong>
      <p>{why}</p>
    </div>
  )
}

export function StarterExample({ item }) {
  return (
    <details className="starterExample">
      <summary>Starter code and field names</summary>
      <p>
        {item.id === 'greeting' ? 'Edit the greeting text.' : 'Replace each ... with your code.'} Keep
        the names shown here.
      </p>
      <pre>{item.starter}</pre>
      {item.starter.startsWith('def ') && (
        <pre>
          {item.tests[0][0]} → {item.tests[0][1]}
        </pre>
      )}
    </details>
  )
}

export function Trail({ modules, nextLesson, completed }) {
  const [unit, setUnit] = useState(() => modules.findIndex((m) => m.title === nextLesson.topic))
  const { title, lessons } = modules[unit]
  const active = lessons.includes(nextLesson)
    ? nextLesson
    : lessons.find((l) => !completed(l)) || lessons[0]
  const count = lessons.filter(completed).length
  return (
    <section className="trail">
      <div className="unit">
        <small>
          Module {unit + 1} of {modules.length}
        </small>
        <h1>
          {title} <ChevronDown />
        </h1>
        <select
          aria-label="Choose module"
          value={unit}
          onChange={(e) => setUnit(Number(e.target.value))}
        >
          {modules.map((m, i) => (
            <option key={m.title} value={i}>
              {i + 1}. {m.title} ({m.lessons.filter(completed).length}/6)
            </option>
          ))}
        </select>
        <div className="meter">
          <i style={{ width: `${(100 * count) / lessons.length}%` }} />
        </div>
        <b>
          {count} / {lessons.length}
        </b>
      </div>
      <div className="trailIntro">
        <div>
          <small>{completed(active) ? 'Review' : 'Up next'}</small>
          <h3>{active.title}</h3>
          <a className="primary" href={'#play-' + active.id}>
            {completed(active) ? 'Replay' : 'Start lesson'} <ArrowRight />
          </a>
        </div>
        <img src="/study.svg" alt="" />
      </div>
      <div className="route">
        {lessons.map((l, i) => {
          const Icon = completed(l) ? Check : l === active ? Play : i === 5 ? Trophy : Star
          return (
            <a
              href={'#play-' + l.id}
              key={l.id}
              className={completed(l) ? 'passed' : l === active ? 'now' : ''}
            >
              <i>
                <Icon />
              </i>
              <span>{l.title}</span>
            </a>
          )
        })}
      </div>
      {unit < modules.length - 1 && (
        <button
          className="advance"
          onClick={() => {
            setUnit(unit + 1)
            window.scrollTo(0, 0)
          }}
        >
          Next module <ArrowRight />
        </button>
      )}
      <Install />
    </section>
  )
}

function shuffle(array) {
  const output = [...array]
  for (let i = output.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[output[j], output[i]] = [output[i], output[j]]
  }
  return output
}

export function Round({ item, lessons, complete, completed }) {
  const index = lessons.indexOf(item)
  const steps = rounds(index)
  const key = 'pypath:step:' + item.id
  const [step, setStep] = useState(() => Number(localStorage.getItem(key)) || 0)
  const [reading, setReading] = useState(() => localStorage.getItem(key) === null)
  const [earned, setEarned] = useState(false)
  const [feedback, setFeedback] = useState('')
  const completedSteps = step + Number(feedback === 'correct')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step, reading])
  function practice() {
    localStorage.setItem(key, step)
    setReading(false)
  }
  function advance() {
    setFeedback('')
    const next = step + 1
    if (next === steps.length) {
      setEarned(!completed(item))
      complete()
      localStorage.removeItem(key)
    } else localStorage.setItem(key, next)
    setStep(next)
  }
  return (
    <main className="round">
      <div className="topLine">
        <a href="#Learn" aria-label="Exit lesson">
          <X />
        </a>
        {reading ? (
          <small>
            Lesson {index + 1} of {lessons.length}
          </small>
        ) : (
          <>
            <div
              className="meter"
              role="progressbar"
              aria-label="Lesson progress"
              aria-valuenow={completedSteps}
              aria-valuemin={0}
              aria-valuemax={steps.length}
            >
              <i style={{ width: `${(completedSteps / steps.length) * 100}%` }} />
            </div>
            <b>
              {completedSteps} / {steps.length}
            </b>
          </>
        )}
      </div>
      {!reading && <LessonSteps completed={completedSteps} />}
      {step === steps.length ? (
        <section className="finish">
          <img src="/study.svg" alt="" />
          <h1>{earned ? 'Lesson complete!' : 'Review complete!'}</h1>
          <p>{item.title}</p>
          <strong>
            <Zap />
            {earned ? '+10 XP' : '3 correct answers'}
          </strong>
          <a
            className="primary"
            href={lessons[index + 1] ? '#play-' + lessons[index + 1].id : '#Practice'}
          >
            {lessons[index + 1] ? 'Next lesson' : 'Try a challenge'}
            <ArrowRight />
          </a>
          <a href={'#' + item.id}>Practice in the Python editor</a>
          <a href="#Learn">Back to path</a>
        </section>
      ) : (
        <Question
          key={step}
          {...{ item, step, steps, advance, feedback, setFeedback, reading, setReading, practice }}
        />
      )}
    </main>
  )
}

function Question({ item, step, steps, advance, feedback, setFeedback, reading, setReading, practice }) {
  const { question, options, code, result } = steps[step]
  const build = step === 2
  const [tiles] = useState(() => {
    const scrambled = shuffle(options)
    if (build && scrambled.join('') === options.join('')) scrambled.push(scrambled.shift())
    return scrambled
  })
  const [selected, setSelected] = useState([])
  const ready = selected.length === (build ? tiles.length : 1)
  const correct = feedback === 'correct'
  function check() {
    if (correct) return advance()
    if (feedback) {
      setFeedback('')
      setSelected([])
      return
    }
    const ok = selected.every((n, i) => tiles[n] === options[i])
    setFeedback(ok ? 'correct' : 'wrong')
  }
  if (reading)
    return (
      <>
        <section className="question lessonIntro">
          <small>{item.topic}</small>
          <h1>{item.title}</h1>
          <VoiceLesson item={item} />
          <LessonGoal item={item} />
          <h3>How it works</h3>
          <p>{item.theory}</p>
          <pre>{item.example}</pre>
          <OperatorButton />
          <StarterExample item={item} />
        </section>
        <footer>
          <button className="primary" onClick={practice}>
            {step || selected.length ? 'Resume practice' : 'Start practice'} <ArrowRight />
          </button>
        </footer>
      </>
    )
  return (
    <>
      <section className="question">
        <div className="row">
          <button className="reviewLesson" onClick={() => setReading(true)}>
            <BookOpen />
            Review lesson
          </button>
          <a href={'#' + item.id}>
            <CodeXml /> Editor
          </a>
        </div>
        <VoiceLesson item={item} />
        <div className="row">
          <small>{item.title}</small>
          <OperatorButton compact />
        </div>
        <h2>{question}</h2>
        {code && <pre>{code}</pre>}
        {build && (
          <>
            <p>Match the previous snippet exactly. Tap a piece to undo it.</p>
            <pre>Result: {result}</pre>
            <div className="answerTray">
              {selected.map((n) => (
                <button
                  key={n}
                  disabled={!!feedback}
                  onClick={() => setSelected(selected.filter((j) => j !== n))}
                >
                  {tiles[n]}
                </button>
              ))}
            </div>
          </>
        )}
        <div className={build ? 'tileBank' : 'choices'}>
          {tiles.map((label, n) => (
            <button
              key={n}
              disabled={!!feedback || (build && selected.includes(n))}
              aria-pressed={selected.includes(n)}
              onClick={() => setSelected(build ? [...selected, n] : [n])}
            >
              {!build && <i>{n + 1}</i>}
              {label}
            </button>
          ))}
        </div>
      </section>
      <footer className={feedback}>
        <div aria-live="polite">
          {feedback && (
            <>
              <h3>
                {correct ? (
                  <>
                    <Check /> Nice work!
                  </>
                ) : (
                  <>Not quite. Try again.</>
                )}
              </h3>
              {!correct && (
                <p>
                  {step === 0
                    ? `Remember: ${options[0]}`
                    : build
                      ? steps[1].code
                      : `The result is ${options[0]}.`}
                </p>
              )}
            </>
          )}
        </div>
        <button className="primary" disabled={!ready} onClick={check}>
          {correct ? (build ? 'Finish lesson' : 'Continue') : feedback ? 'Try again' : 'Check answer'}
        </button>
      </footer>
    </>
  )
}
