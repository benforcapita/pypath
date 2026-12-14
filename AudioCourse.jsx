import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  AudioLines,
  Captions,
  CheckCircle2,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
} from 'lucide-react'
import { recaps } from './recaps.js'
import { narration } from './narration.js'
import { time, useSpeed } from './VoiceLesson.jsx'
import './listen.css'

const savedKey = 'pypath:listening'
const listenedKey = 'pypath:listened'
const source = (id) => `/voice/${id}.mp3`

export function AudioCourse({ modules }) {
  const tracks = useMemo(
    () =>
      modules.flatMap((module, unit) => [
        ...module.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          unit,
          text: narration[lesson.id],
        })),
        { ...recaps[unit], unit, recap: true },
      ]),
    [modules],
  )
  const [saved] = useState(() => JSON.parse(localStorage.getItem(savedKey) || '{}'))
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      tracks.findIndex((t) => t.id === saved.id),
    ),
  )
  const [listened, setListened] = useState(() => JSON.parse(localStorage.getItem(listenedKey) || '[]'))
  const [onlyRecaps, setOnlyRecaps] = useState(!!saved.onlyRecaps)
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const [position, setPosition] = useState(saved.seconds || 0)
  const [duration, setDuration] = useState(0)
  const audio = useRef(null)
  const resume = useRef(saved.seconds || 0)
  const [speed, changeSpeed] = useSpeed(audio)
  const current = tracks[index]
  const queue = useMemo(() => tracks.filter((t) => !onlyRecaps || t.recap), [tracks, onlyRecaps])
  const cursor = queue.indexOf(current)
  const previous = queue[cursor - 1],
    next = queue[cursor + 1]

  function remember(track, seconds, recapMode = onlyRecaps) {
    localStorage.setItem(savedKey, JSON.stringify({ id: track.id, seconds, onlyRecaps: recapMode }))
  }

  function play() {
    const player = audio.current
    if (player.error) player.load()
    player.playbackRate = speed
    setError('')
    player.play().catch((err) => {
      if (err.name !== 'AbortError') setError('Playback paused. Tap play to retry.')
    })
  }

  // Reuse the user-activated media element across tracks on mobile browsers.
  function choose(track, auto = true, recapMode = onlyRecaps) {
    const player = audio.current
    if (track === current) {
      if (auto) player.paused ? play() : player.pause()
      return
    }
    resume.current = 0
    remember(track, 0, recapMode)
    setIndex(tracks.indexOf(track))
    setDuration(0)
    setPosition(0)
    setError('')
    player.src = source(track.id)
    if (auto) play()
  }

  function finish() {
    if (!listened.includes(current.id)) {
      const updated = [...listened, current.id]
      setListened(updated)
      localStorage.setItem(listenedKey, JSON.stringify(updated))
    }
    if (next) choose(next)
    else remember(current, 0)
  }

  function seek(value) {
    if (!duration) return
    audio.current.currentTime = Math.min(duration, Math.max(0, value))
    remember(current, audio.current.currentTime)
    setPosition(audio.current.currentTime)
  }

  useEffect(() => {
    const player = audio.current
    player.src = source(current.id)
    return () => player.pause()
  }, [])

  useEffect(() => {
    const session = navigator.mediaSession
    if (!session || !window.MediaMetadata) return
    session.metadata = new MediaMetadata({
      title: current.title,
      artist: 'PyPath',
      album: modules[current.unit].title,
      artwork: [{ src: '/generated/icon-512.png', sizes: '512x512', type: 'image/png' }],
    })
    session.setActionHandler('previoustrack', previous ? () => choose(previous) : null)
    session.setActionHandler('nexttrack', next ? () => choose(next) : null)
    return () => {
      session.setActionHandler('previoustrack', null)
      session.setActionHandler('nexttrack', null)
      session.metadata = null
    }
  }, [current, previous, next, speed, onlyRecaps])

  return (
    <section className="audioCourse">
      <div className="row listenHeading">
        <h1>Audio lessons</h1>
        <span>
          <Headphones />
          {listened.length} / {tracks.length}
        </span>
      </div>
      <div className="listenGrid">
        <div className="deck">
          <section className="nowPlaying">
            <audio
              ref={audio}
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={({ currentTarget: player }) => {
                setPlaying(false)
                if (
                  player.readyState &&
                  !player.ended &&
                  player.getAttribute('src') === source(current.id)
                )
                  remember(current, player.currentTime)
              }}
              onEnded={finish}
              onError={() => {
                setError('Audio unavailable. Reconnect and tap play to retry.')
                setPlaying(false)
              }}
              onLoadedMetadata={({ currentTarget: player }) => {
                if (!Number.isFinite(player.duration)) return
                setDuration(player.duration)
                player.playbackRate = speed
                if (resume.current > 0 && resume.current < player.duration)
                  player.currentTime = resume.current
                resume.current = 0
              }}
              onTimeUpdate={({ currentTarget: player }) => {
                if (
                  !player.readyState ||
                  player.ended ||
                  player.getAttribute('src') !== source(current.id)
                )
                  return
                setPosition(player.currentTime)
                if (Math.floor(player.currentTime) !== Math.floor(position))
                  remember(current, Math.floor(player.currentTime))
              }}
            />
            <div className="trackHero">
              <div className="album">
                <img src="/study.svg" alt="" />
              </div>
              <div aria-live="polite">
                <small>
                  Module {current.unit + 1} · {current.recap ? 'Recap' : 'Lesson'}
                </small>
                <h2>{current.title}</h2>
                <p>{modules[current.unit].title}</p>
              </div>
            </div>
            <input
              type="range"
              aria-label="Track position"
              min={0}
              max={duration || 0}
              value={position}
              step="0.1"
              disabled={!duration}
              onChange={(e) => seek(Number(e.target.value))}
            />
            <div className="row trackTimes">
              <span>{time(position)}</span>
              <span>
                {cursor + 1} of {queue.length}
              </span>
              <span>{time(duration)}</span>
            </div>
            <div className="transport">
              <button aria-label="Previous track" disabled={!previous} onClick={() => choose(previous)}>
                <SkipBack />
              </button>
              <button aria-label="Back 10 seconds" onClick={() => seek(position - 10)}>
                <RotateCcw />
                <b>10</b>
              </button>
              <button
                className="bigPlay"
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => choose(current)}
              >
                {playing ? <Pause /> : <Play />}
              </button>
              <button aria-label="Forward 10 seconds" onClick={() => seek(position + 10)}>
                <RotateCw />
                <b>10</b>
              </button>
              <button aria-label="Next track" disabled={!next} onClick={() => choose(next)}>
                <SkipForward />
              </button>
            </div>
            <div className="row options">
              <button aria-label={`Playback speed ${speed}x`} onClick={changeSpeed}>
                {speed}×
              </button>
              <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                <Captions />
                Transcript
              </button>
              <a href={'#play-' + (current.recap ? modules[current.unit].lessons[0].id : current.id)}>
                Practice <ArrowRight />
              </a>
            </div>
            {error && <p role="alert">{error}</p>}
          </section>
          {expanded && <p className="card script">{current.text}</p>}
        </div>
        <section className="queue">
          <div className="modes">
            {[false, true].map((mode) => (
              <button
                key={String(mode)}
                aria-pressed={mode === onlyRecaps}
                onClick={() => {
                  setOnlyRecaps(mode)
                  if (mode && !current.recap)
                    choose(
                      tracks.find((t) => t.unit === current.unit && t.recap),
                      playing,
                      mode,
                    )
                  else remember(current, position, mode)
                }}
              >
                {mode ? 'Recaps only' : 'Full course'}
              </button>
            ))}
          </div>
          {modules.map((module, unit) => (
            <section key={module.title} className="card unitQueue">
              <h3>
                <span>{String(unit + 1).padStart(2, '0')}</span>
                {module.title}
              </h3>
              {queue
                .filter((t) => t.unit === unit)
                .map((t) => (
                  <button
                    key={t.id}
                    aria-current={t === current ? 'true' : undefined}
                    onClick={() => choose(t)}
                  >
                    {t === current && playing ? (
                      <AudioLines />
                    ) : listened.includes(t.id) ? (
                      <CheckCircle2 />
                    ) : (
                      <Play />
                    )}
                    <span>{t.title}</span>
                    {t.recap && <small>Recap</small>}
                  </button>
                ))}
            </section>
          ))}
        </section>
      </div>
    </section>
  )
}
