import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Podcast } from 'lucide-react'
import { episodes } from './podcasts.js'
import { VoiceLesson } from './VoiceLesson.jsx'
import './podcasts.css'

export function PodcastLink() {
  return (
    <a className="podLink" href="#Podcasts">
      <Podcast />
      Interactive podcasts
      <ArrowRight />
    </a>
  )
}

export function Podcasts({ modules }) {
  const [progress, setProgress] = useState(() =>
    JSON.parse(localStorage.getItem('pypath:podcasts') || '{}'),
  )
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      episodes.findIndex((ep) => progress[ep.id] !== ep.parts.length),
    ),
  )
  const episode = episodes[index]
  const [step, setStep] = useState(() => progress[episode.id] || 0)
  const count = episodes.filter((ep) => progress[ep.id] === ep.parts.length).length
  function select(i) {
    const target = episodes[i]
    setIndex(i)
    setStep(progress[target.id] === target.parts.length ? 0 : progress[target.id] || 0)
    window.scrollTo(0, 0)
  }
  function credit() {
    const updated = { ...progress, [episode.id]: Math.max(step + 1, progress[episode.id] || 0) }
    localStorage.setItem('pypath:podcasts', JSON.stringify(updated))
    setProgress(updated)
  }
  return (
    <section className="audioCourse podcasts">
      <div className="row listenHeading">
        <h1>Interactive podcasts</h1>
        <span>
          <Podcast />
          {count} / {episodes.length}
        </span>
      </div>
      <div className="listenGrid">
        <div>
          {step === episode.parts.length ? (
            <div className="card podPart">
              <CheckCircle2 />
              <h2>Episode complete</h2>
              <p>{episode.title} · All three checkpoints passed.</p>
              {index + 1 < episodes.length ? (
                <button className="primary" onClick={() => select(index + 1)}>
                  Next episode <ArrowRight />
                </button>
              ) : (
                <button className="primary" onClick={() => select(0)}>
                  Back to episode one
                </button>
              )}
              <a className="podLink" href={'#play-' + modules[index].lessons[0].id}>
                Practice this module <ArrowRight />
              </a>
            </div>
          ) : (
            <Segment
              key={`${index}:${step}`}
              {...{ index, episode, step, credit }}
              advance={() => {
                setStep(step + 1)
                window.scrollTo(0, 0)
              }}
            />
          )}
          <a className="podLink" href="#Listen">
            Listen without questions <ArrowRight />
          </a>
        </div>
        <section className="card unitQueue">
          <h3>Episode path</h3>
          {episodes.map((ep, i) => (
            <button
              key={ep.id}
              aria-current={index === i ? 'true' : undefined}
              onClick={() => {
                if (index !== i || step === ep.parts.length) select(i)
              }}
            >
              <b>{String(i + 1).padStart(2, '0')}</b>
              <span>
                {ep.title}
                <em>{modules[i].title}</em>
              </span>
              {progress[ep.id] === ep.parts.length ? (
                <CheckCircle2 aria-label="Completed" />
              ) : (
                <small>{progress[ep.id] || 0}/3</small>
              )}
            </button>
          ))}
        </section>
      </div>
    </section>
  )
}

function Segment({ episode, index, step, advance, credit }) {
  const part = episode.parts[step]
  const [ready, setReady] = useState(false)
  const [selected, setSelected] = useState('')
  const [choices] = useState(() =>
    Math.random() < 0.5 ? [part.answer, part.alternative] : [part.alternative, part.answer],
  )
  const correct = selected === part.answer
  return (
    <section className="card podPart">
      <div className="podCover">
        <small>
          Episode {index + 1} · Part {step + 1} of 3
        </small>
        <h2>{episode.title}</h2>
        <div className="podBars" aria-hidden="true">
          {Array.from({ length: 43 }, (_, i) => (
            <i key={i} style={{ height: 8 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.17)) * 36 }} />
          ))}
        </div>
        <b>{step === 0 ? 'The scenario' : part.title}</b>
        <VoiceLesson item={part} onFinish={() => setReady(true)} />
      </div>
      {!ready ? (
        <div className="podPrompt">
          <p>Listen to the clip. It stops for a question before the next part.</p>
          <button className="podLink" onClick={() => setReady(true)}>
            Go to checkpoint <ArrowRight />
          </button>
        </div>
      ) : (
        <div className="podPrompt">
          <small>Checkpoint {step + 1}</small>
          <h3>{part.question}</h3>
          <div className="choices">
            {choices.map((choice) => (
              <button
                key={choice}
                disabled={correct}
                aria-pressed={choice === selected}
                onClick={() => {
                  setSelected(choice)
                  if (choice === part.answer) credit()
                }}
              >
                {choice}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {selected && (
              <p>
                <strong>{correct ? 'Correct.' : 'Try again.'}</strong> {part.why}
              </p>
            )}
          </div>
          {correct && (
            <button className="primary" onClick={advance}>
              {step === 2 ? 'Finish episode' : 'Next part'} <ArrowRight />
            </button>
          )}
        </div>
      )}
    </section>
  )
}
