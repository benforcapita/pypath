import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookOpen,
  CodeXml,
  FolderKanban,
  Bookmark,
  Flame,
  Search,
  ArrowRight,
  Layers,
  ChevronRight,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Terminal,
  Workflow,
  Boxes,
  Wrench,
  Box,
  Network,
  ChartColumn,
  BrainCircuit,
  Sparkles,
  Database,
  Check,
  Clock3,
  CirclePlay,
  FileText,
  CalendarDays,
  ArrowLeft,
  X,
  Lightbulb,
  RotateCcw,
  Play,
  Square,
  ExternalLink,
  GraduationCap,
  NotebookPen,
  CheckCircle2,
  ArrowUpRight,
  Sun,
  Braces,
  Headphones,
  HardDriveDownload,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/space-grotesk'
import './practice.js'
import { items, modules } from './course.js'
import { guides } from './guides.js'
import './style.css'
import { Trail, Round, LessonGoal, StarterExample } from './Trail.jsx'
import { Install } from './Install.jsx'
import { VoiceLesson } from './VoiceLesson.jsx'
import { AudioCourse } from './AudioCourse.jsx'
import { Podcasts, PodcastLink } from './Podcasts.jsx'
import { Checklist } from './Checklist.jsx'
import { OperatorButton, OperatorSheet } from './Operators.jsx'
import { ProgressBackup } from './ProgressBackup.jsx'
import './mobile.css'

const PythonEditor = React.lazy(() => import('./PythonEditor.jsx'))
const navigation = {
  Learn: BookOpen,
  Listen: Headphones,
  Practice: CodeXml,
  Projects: FolderKanban,
  Bookmarks: Bookmark,
}
const icons = [
  Terminal,
  Workflow,
  Boxes,
  Wrench,
  Box,
  Network,
  ChartColumn,
  BrainCircuit,
  Sparkles,
  Database,
]
const groups = ['Lesson', 'Challenge', 'Project'].map((kind) => items.filter((i) => i.kind === kind))
const [lessons, problems, projects] = groups
const number = (n) => String(n).padStart(2, '0')
const dateKey = (date) =>
  `${date.getFullYear()}-${number(date.getMonth() + 1)}-${number(date.getDate())}`
const today = new Date()
const daily =
  problems[
    Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000) %
      problems.length
  ]
const read = (key, initial) => JSON.parse(localStorage.getItem('pypath:' + key) ?? 'null') ?? initial
function useSaved(key, initial) {
  const [value, set] = useState(() => read(key, initial))
  return [
    value,
    (next) => {
      localStorage.setItem('pypath:' + key, JSON.stringify(next))
      set(next)
    },
  ]
}
function Logo() {
  return (
    <a className="logo" href="#Learn">
      <svg viewBox="0 0 40 40" width="38" aria-hidden="true">
        {[0, 180].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 20 20)`}>
            <path
              fill={angle ? '#ffbf37' : '#00876b'}
              d="M10 9V7Q10 1 20 1T30 7V14Q30 19 24 19H15Q8 19 8 26V30H7Q1 30 1 21T7 11H21V9Z"
            />
            <circle cx="16" cy="6" r="1.9" fill="white" />
          </g>
        ))}
      </svg>
      PyPath
    </a>
  )
}
function Modal({ close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modal">
        <button aria-label="Close" className="close icon" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
function App() {
  const [page, setPage] = useState(location.hash.slice(1) || 'Learn')
  const [done, setDone] = useSaved('done', [])
  const [marks, setMarks] = useSaved('marks', [])
  const [days, setDays] = useSaved('days', [])
  const [modal, setModal] = useState('')
  const [name, setName] = useSaved('name', 'Ben')
  const [query, setQuery] = useState('')
  const [resume, setResume] = useSaved('resume', '')
  const playing = lessons.find((l) => page === 'play-' + l.id)
  const current = playing || items.find((i) => i.id === page)
  const tab =
    page === 'Podcasts'
      ? 'Listen'
      : current
        ? { Lesson: 'Learn', Challenge: 'Practice', Project: 'Projects' }[current.kind]
        : Object.hasOwn(navigation, page)
          ? page
          : 'Learn'
  const nextLesson =
    lessons.find((l) => l.id === resume && !done.includes(l.id)) ||
    lessons.find((l) => !done.includes(l.id)) ||
    lessons[0]
  const [open, setOpen] = useState([nextLesson.topic])
  const completed = (item) => done.includes(item.id)
  const toggleMark = (id) =>
    setMarks(marks.includes(id) ? marks.filter((m) => m !== id) : [...marks, id])
  let streak = 0
  const day = new Date()
  if (!days.includes(dateKey(day))) day.setDate(day.getDate() - 1)
  while (days.includes(dateKey(day))) {
    streak++
    day.setDate(day.getDate() - 1)
  }
  function complete() {
    if (!completed(current)) setDone([...done, current.id])
    const key = dateKey(new Date())
    if (!days.includes(key)) setDays([...days, key])
  }
  useEffect(() => {
    const change = () => {
      setPage(location.hash.slice(1) || 'Learn')
      setModal('')
      window.scrollTo(0, 0)
    }
    const shortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setQuery('')
        setModal('search')
      }
    }
    addEventListener('hashchange', change)
    addEventListener('keydown', shortcut)
    return () => {
      removeEventListener('hashchange', change)
      removeEventListener('keydown', shortcut)
    }
  }, [])
  useEffect(() => {
    if (current?.kind === 'Lesson') {
      setResume(current.id)
      setOpen((list) => (list.includes(current.topic) ? list : [current.topic, ...list]))
    }
    const title = page === 'Operators' ? 'Python operators' : page === 'Podcasts' ? 'Podcasts' : tab
    document.title = `${current?.title || title} | PyPath`
  }, [page])
  const matches = items.filter((i) =>
    `${i.title} ${i.kind} ${i.topic} ${i.task}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  if (playing)
    return (
      <Round key={page} item={playing} lessons={lessons} complete={complete} completed={completed} />
    )
  return (
    <>
      <header>
        <div className="wrap bar">
          <Logo />
          <nav>
            {Object.entries(navigation).map(([label, Icon]) => (
              <a key={label} className={label === tab ? 'active' : ''} href={'#' + label}>
                <Icon />
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <span className="xp">{done.length * 10} XP</span>
            <button
              className="icon"
              aria-label="Search course"
              title="Search (Ctrl/⌘ K)"
              onClick={() => {
                setQuery('')
                setModal('search')
              }}
            >
              <Search />
            </button>
            <button className="streak" title="Study streak" onClick={() => setModal('streak')}>
              <Flame fill="#ff9a36" color="#f58423" />
              {streak}
            </button>
            <button className="avatar" aria-label="Profile" onClick={() => setModal('profile')}>
              {name.slice(0, 1).toUpperCase()}
            </button>
          </div>
        </div>
      </header>
      <main className={'wrap ' + (current ? 'workspace' : '')}>
        {current ? (
          <Editor key={page} item={current} {...{ complete, completed, toggleMark, marks, tab }} />
        ) : page === 'Operators' ? (
          <OperatorSheet />
        ) : page === 'Podcasts' ? (
          <Podcasts modules={modules} />
        ) : tab === 'Listen' ? (
          <>
            <PodcastLink />
            <AudioCourse modules={modules} />
          </>
        ) : tab === 'Learn' ? (
          <>
            <PodcastLink />
            <a className="opHome" href="#Operators">
              <BookOpen />
              Python operator cheat sheet
            </a>
            <Trail {...{ modules, nextLesson, completed }} />
            <section className="hero">
              <div className="eyebrow">
                <GraduationCap /> Learning path
              </div>
              <h1>Python &amp; AI Bootcamp</h1>
              <p>Go from Python basics to building real-world AI applications.</p>
              <div className="meta">
                <span>
                  <Layers />
                  {modules.length} modules
                </span>
                <span>
                  <BookOpen />
                  {lessons.length} lessons
                </span>
                <span>
                  <CodeXml />
                  {problems.length} challenges
                </span>
                <span>
                  <FolderKanban />
                  {projects.length} projects
                </span>
              </div>
              <a className="primary" href={'#play-' + nextLesson.id}>
                {lessons.every(completed)
                  ? 'Review course'
                  : resume || lessons.some(completed)
                    ? 'Continue learning'
                    : 'Start learning'}
                <ArrowRight />
              </a>
              <a className="editorLink" href={'#' + nextLesson.id}>
                Open editor
              </a>
              <img src="/study.svg" alt="A golden python coding with headphones and coffee" />
            </section>
            <div className="dashboard">
              <section>
                <div className="row heading">
                  <h2>Curriculum</h2>
                  <button
                    className="expand"
                    onClick={() =>
                      setOpen(open.length === modules.length ? [] : modules.map((m) => m.title))
                    }
                  >
                    {open.length === modules.length ? (
                      <>
                        <ChevronsDownUp />
                        Collapse all
                      </>
                    ) : (
                      <>
                        <ChevronsUpDown />
                        Expand all
                      </>
                    )}
                  </button>
                </div>
                {modules.map(({ title, lessons, description }, i) => {
                  const Icon = icons[i],
                    expanded = open.includes(title)
                  return (
                    <article className="module card" key={title}>
                      <button
                        className="moduleTitle"
                        aria-expanded={expanded}
                        onClick={() =>
                          setOpen(expanded ? open.filter((t) => t !== title) : [...open, title])
                        }
                      >
                        <span className={'tile c' + (i % 5)}>
                          <Icon />
                        </span>
                        <div>
                          <small>Module {number(i + 1)}</small>
                          <h3>{title}</h3>
                        </div>
                        <span className="count">
                          {lessons.filter(completed).length} / {lessons.length}
                        </span>
                        {expanded ? <ChevronDown /> : <ChevronRight />}
                      </button>
                      {expanded && (
                        <div className="lessons" aria-label={description}>
                          {lessons.map((l, j) => (
                            <a
                              className={
                                'lesson ' + (nextLesson === l && !completed(l) ? 'current' : '')
                              }
                              key={l.id}
                              href={'#play-' + l.id}
                            >
                              <span className="status">
                                {completed(l) ? (
                                  <CheckCircle2 />
                                ) : nextLesson === l ? (
                                  <CirclePlay />
                                ) : (
                                  <span />
                                )}
                              </span>
                              <span className="title">{l.title}</span>
                              <span className="duration">
                                <Clock3 />
                                {4 + i * 2 + j * 2} min
                              </span>
                              <ChevronRight />
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  )
                })}
              </section>
              <aside>
                <Progress completed={completed} onSave={() => setModal('backup')} />
                <Install />
                <section className="card daily">
                  <div className="row">
                    <h3>
                      <CalendarDays />
                      Daily challenge
                    </h3>
                    <Sun />
                  </div>
                  <h2>{daily.title}</h2>
                  <span className={'badge ' + daily.difficulty}>{daily.difficulty}</span>
                  <a href={'#' + daily.id}>
                    {completed(daily) ? 'Review challenge' : 'Solve challenge'}
                    <ArrowRight />
                  </a>
                </section>
                <a
                  className="card link"
                  href="/generated/reference.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  <NotebookPen />
                  Interview prep &amp; flashcards
                  <ExternalLink />
                </a>
              </aside>
            </div>
          </>
        ) : (
          <Catalog key={tab} {...{ tab, completed, marks, toggleMark }} />
        )}
      </main>
      {modal && (
        <Modal close={() => setModal('')}>
          {modal === 'backup' ? (
            <ProgressBackup />
          ) : modal === 'search' ? (
            <>
              <h2>Search the bootcamp</h2>
              <input
                autoFocus
                placeholder="Try “vectors” or “loops”"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="results">
                {matches.map((i) => (
                  <a key={i.id} href={'#' + i.id} onClick={() => setModal('')}>
                    {i.title}
                    <span>{i.kind}</span>
                  </a>
                ))}
                {!matches.length && 'No matches. Try a different topic.'}
              </div>
            </>
          ) : modal === 'streak' ? (
            <>
              <h2>{streak} day streak</h2>
              <p>
                Finish an interactive lesson or pass an editor submission each day to keep your streak
                going.
              </p>
              <div className="week">
                {Array.from({ length: 7 }, (_, i) => {
                  const d = new Date()
                  d.setDate(d.getDate() + i - 6)
                  return (
                    <span key={i}>
                      {d.toLocaleDateString('en', { weekday: 'short' })}
                      <b className={days.includes(dateKey(d)) ? 'filled' : ''}>{d.getDate()}</b>
                    </span>
                  )
                })}
              </div>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setName(e.target.display.value.trim() || name)
                setModal('')
              }}
            >
              <h2>Your profile</h2>
              <Install />
              <p>Code, notes, bookmarks and progress are saved in this browser on this device.</p>
              <button type="button" className="backupLink" onClick={() => setModal('backup')}>
                <HardDriveDownload />
                Save progress or restore
              </button>
              <label>
                Display name
                <input name="display" defaultValue={name} required maxLength={32} />
              </label>
              <button className="primary">Save changes</button>
            </form>
          )}
        </Modal>
      )}
    </>
  )
}

function Progress({ completed, onSave }) {
  const n = items.filter(completed).length,
    percent = Math.round((n / items.length) * 100)
  return (
    <section className="card progress">
      <div className="row">
        <h3>Your progress</h3>
        <button className="backupLink" onClick={onSave}>
          <HardDriveDownload />
          Save progress
        </button>
      </div>
      <div className="overview">
        <div className="ring" style={{ '--percent': `${percent}%` }}>
          <b>{percent}%</b>
        </div>
        <div>
          <strong>
            {n} <span>/ {items.length}</span>
          </strong>
          <p>Activities completed</p>
        </div>
      </div>
      {groups.map((g, i) => {
        const Icon = [BookOpen, CodeXml, FolderKanban][i]
        return (
          <div key={i} className="stat">
            <Icon />
            {g[0].kind}s{' '}
            <b>
              {g.filter(completed).length} <span>/ {g.length}</span>
            </b>
          </div>
        )
      })}
    </section>
  )
}
function Catalog({ tab, marks, toggleMark, completed }) {
  const [filter, setFilter] = useState('All')
  const [text, setText] = useState('')
  const list =
    tab === 'Bookmarks'
      ? items.filter((i) => marks.includes(i.id))
      : tab === 'Practice'
        ? problems
        : projects
  const visible = list.filter(
    (i) =>
      i.title.toLowerCase().includes(text.toLowerCase()) &&
      (filter === 'All' ||
        i.difficulty === filter ||
        (filter === 'Completed' && completed(i)) ||
        (filter === 'Unsolved' && !completed(i))),
  )
  return (
    <section className="catalog">
      <h1>{tab === 'Practice' ? 'Coding challenges' : tab}</h1>
      <p>
        {
          {
            Practice: 'Practice interview patterns with examples, test cases and explained solutions.',
            Projects: 'Build practical Python and AI tools from real-world briefs.',
            Bookmarks: 'Revisit the activities you’ve saved.',
          }[tab]
        }
      </p>
      <div className="filters">
        <input
          aria-label="Filter by title"
          placeholder="Search by title"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <select
          aria-label="Filter activities"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {[
            'All',
            ...(tab === 'Bookmarks' ? [] : ['Easy', 'Medium', 'Hard']),
            'Completed',
            'Unsolved',
          ].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      {!visible.length && (
        <p>
          {!list.length
            ? 'Use the bookmark icon in any activity to save it here.'
            : 'No matches for these filters.'}
        </p>
      )}
      {visible.map((i) => (
        <article className="card listing" key={i.id}>
          <a href={'#' + i.id}>
            {completed(i) ? (
              <CheckCircle2 />
            ) : i.kind === 'Project' ? (
              <FolderKanban />
            ) : i.kind === 'Lesson' ? (
              <FileText />
            ) : (
              <Braces />
            )}
            <div>
              <h3>{i.title}</h3>
              {i.kind === 'Project' && <p>{i.theory}</p>}
            </div>
            <span className={'badge ' + i.difficulty}>
              {tab === 'Bookmarks' ? i.kind : i.difficulty}
            </span>
          </a>
          <Mark {...{ i, marks, toggleMark }} />
        </article>
      ))}
      {tab === 'Projects' && filter === 'All' && !text && (
        <details className="card instructions">
          <summary>
            <GraduationCap />
            Bonus lab: Recognize handwritten digits with scikit-learn
          </summary>
          <p>
            Move from hand-written Python models to an industry library. Download the lab, then open a
            terminal in the download folder. On macOS or Linux with Python 3.11 or newer, run:
          </p>
          <pre>{`python3 -m venv .venv
.venv/bin/python -m pip install scikit-learn
.venv/bin/python digits_lab.py`}</pre>
          <p>
            Each image has 64 pixels and one digit label. Compare a baseline that ignores pixels with
            logistic regression. Follow the code to see how a pipeline avoids data leakage during
            cross-validation, then inspect a misclassified image.
          </p>
          <h4>Review questions</h4>
          <p>
            Which digits are confused most often? Which class has the lowest recall? Why choose
            regularization on validation folds rather than the final test set?
          </p>
          <a className="primary" download href="/digits_lab.py">
            Download Python lab <ArrowUpRight />
          </a>
        </details>
      )}
    </section>
  )
}
function Mark({ i, marks, toggleMark }) {
  const saved = marks.includes(i.id)
  return (
    <button
      aria-label={saved ? 'Remove bookmark' : 'Bookmark activity'}
      title={saved ? 'Remove bookmark' : 'Bookmark activity'}
      onClick={() => toggleMark(i.id)}
      className="icon"
    >
      <Bookmark fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
function Editor({ item, complete, completed, marks, toggleMark, tab }) {
  const [code, setCode] = useSaved('code:' + item.id, item.starter)
  const [checks, setChecks] = useSaved('checks:' + item.id, [])
  const checklist = useRef(null)
  const lab = useRef(null)
  const passed = checks.filter((r) => r.ok).length
  function updateCode(value) {
    if (value === code) return
    setCode(value)
    if (checks.length) setChecks([])
    setResult(null)
  }
  const [notes, setNotes] = useSaved('notes:' + item.id, '')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [reset, setReset] = useState(false)
  const worker = useRef(null),
    timer = useRef(null)
  const list = groups.find((g) => g.includes(item)),
    index = list.indexOf(item)
  const next = list[index + 1] || groups[groups.indexOf(list) + 1]?.[0]
  const challenge = item.kind === 'Challenge'
  const guide = guides[modules.findIndex((m) => m.title === item.topic)]
  function stop() {
    worker.current?.terminate()
    clearTimeout(timer.current)
    setBusy(false)
  }
  useEffect(
    () => () => {
      worker.current?.terminate()
      clearTimeout(timer.current)
    },
    [],
  )
  function run(submit) {
    if (busy) return
    setResult(null)
    setBusy(true)
    const job = new Worker('/runner.js')
    worker.current = job
    function fail(output) {
      stop()
      setResult({ output, results: [] })
    }
    timer.current = setTimeout(() => fail('Time limit reached. Check for an infinite loop.'), 15000)
    job.onerror = () => fail('Python could not load. Refresh and try again.')
    job.onmessage = ({ data }) => {
      stop()
      const pass = submit && data.results.length === item.tests.length && data.results.every((r) => r.ok)
      if (submit) setChecks(data.results)
      if (pass) complete()
      setResult({ ...data, pass, submit })
    }
    job.postMessage({
      code,
      tests: submit ? item.tests : item.starter.startsWith('def ') ? item.tests.slice(0, 1) : [],
    })
  }
  return (
    <>
      <div className="row crumb">
        <a href={'#' + tab}>
          <ArrowLeft />
          {tab === 'Learn' ? 'Curriculum' : tab}
        </a>
        <span>
          {item.kind} {index + 1} of {list.length}
        </span>
        <Mark i={item} {...{ marks, toggleMark }} />
      </div>
      <div className="studio">
        <article className="card instructions">
          <small>{item.kind === 'Lesson' ? item.topic : item.kind + ' / ' + item.difficulty}</small>
          <h2>
            {item.title} {completed(item) && <CheckCircle2 />}
          </h2>
          {guide && (
            <a className="roundLink" href={'#play-' + item.id}>
              <CirclePlay /> Interactive lesson
            </a>
          )}
          {guide && <VoiceLesson item={item} />}
          {guide && <LessonGoal item={item} />}
          {!challenge && <p>{item.theory}</p>}
          <OperatorButton />
          {item.example && (
            <>
              <h4>{item.kind === 'Project' ? 'Build plan' : 'Example'}</h4>
              <pre>{item.example}</pre>
            </>
          )}
          <h4>{challenge ? 'Problem' : 'Your task'}</h4>
          <p>{item.task}</p>
          {guide && <StarterExample item={item} />}
          <div ref={checklist} className="checklistTarget" tabIndex={-1}>
            <Checklist
              item={item}
              checks={checks}
              onEdit={() => {
                lab.current.scrollIntoView({ block: 'start' })
                lab.current.querySelector('.cm-content')?.focus({ preventScroll: true })
              }}
            />
          </div>
          <details>
            <summary>
              <Lightbulb />
              Hint
            </summary>
            <p>{item.hint}</p>
          </details>
          {guide && (
            <details>
              <summary>
                <BookOpen />
                Module guide: {guide.title}
              </summary>
              <p>{guide.walkthrough}</p>
              <pre>{guide.code}</pre>
              <h4>Try it yourself</h4>
              <p>{guide.experiment}</p>
            </details>
          )}
          <details>
            <summary>
              <CodeXml />
              Solution
            </summary>
            {challenge && <p>{item.theory}</p>}
            <pre>{item.solution}</pre>
          </details>
          <details>
            <summary>
              <NotebookPen />
              My notes
            </summary>
            <textarea
              aria-label="My notes"
              placeholder="Notes save automatically"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </details>
        </article>
        <section className="card lab" ref={lab}>
          <div className="row filename">
            <span>
              <Terminal /> main.py
            </span>
            <OperatorButton compact />
            <button
              className="icon"
              title="Reset starter code"
              aria-label="Reset starter code"
              disabled={busy}
              onClick={() => setReset(true)}
            >
              <RotateCcw />
            </button>
          </div>
          <React.Suspense fallback={<pre>Opening Python editor…</pre>}>
            <PythonEditor value={code} onChange={updateCode} editable={!busy} />
          </React.Suspense>
          <div className="actions">
            {busy ? (
              <button
                onClick={() => {
                  stop()
                  setResult({ output: 'Stopped.', results: [] })
                }}
              >
                <Square />
                Stop
              </button>
            ) : (
              <>
                <button onClick={() => run(false)}>
                  <Play />
                  Run code
                </button>
                <button className="primary" onClick={() => run(true)}>
                  Check code
                  <Check />
                </button>
              </>
            )}
          </div>
          <div className="console" aria-live="polite">
            <h4>Console</h4>
            {busy ? (
              'Running Python…'
            ) : !result ? (
              'Run code to see output. Check code tests every requirement.'
            ) : (
              <>
                {result.pass ? (
                  <strong>All checks passed!</strong>
                ) : result.submit && result.results.length > 0 ? (
                  <b>
                    {passed} of {item.tests.length} requirements passed. Try again.
                  </b>
                ) : null}
                {(result.output || !result.results.length) && (
                  <pre>
                    {result.output || 'Finished without output. Use print() to display a value.'}
                  </pre>
                )}
                {result.results
                  .filter((r) => !result.submit || !r.ok)
                  .map((r, i) => (
                    <div key={i} className={'check ' + (r.ok ? 'yes' : 'no')}>
                      {r.ok ? <Check /> : <X />}
                      <code>
                        {r.call} → {r.actual}
                        {!r.ok && ` (expected ${r.expected})`}
                      </code>
                    </div>
                  ))}
              </>
            )}
            {!busy && (
              <button
                className="reviewChecks"
                onClick={() => {
                  checklist.current.scrollIntoView({ block: 'start' })
                  checklist.current.focus({ preventScroll: true })
                }}
              >
                View task checklist · {passed}/{item.tests.length}
              </button>
            )}
            {completed(item) && (
              <a className="primary" href={next ? '#' + next.id : '#Learn'}>
                {next ? 'Next ' + next.kind.toLowerCase() : 'Back to curriculum'}
                <ArrowRight />
              </a>
            )}
          </div>
        </section>
      </div>
      {reset && (
        <Modal close={() => setReset(false)}>
          <h2>Reset code?</h2>
          <p>This replaces your current code with the starter. Your notes and progress stay saved.</p>
          <button
            className="primary"
            onClick={() => {
              updateCode(item.starter)
              setChecks([])
              setResult(null)
              setReset(false)
            }}
          >
            Reset code
          </button>
        </Modal>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
