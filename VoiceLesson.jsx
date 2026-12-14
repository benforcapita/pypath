import React, { useEffect, useId, useRef, useState } from 'react'
import { Captions, Pause, Play, RotateCcw } from 'lucide-react'
import { narration } from './narration.js'
import './voice.css'

const speeds = [0.75, 1, 1.25, 1.5]
const speedKey = 'pypath:voice-speed'
export const time = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export function useSpeed(audio) {
  const [speed, setSpeed] = useState(() => {
    const saved = Number(localStorage.getItem(speedKey))
    return speeds.includes(saved) ? saved : 1
  })
  function changeSpeed() {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length]
    audio.current.playbackRate = next
    localStorage.setItem(speedKey, String(next))
    setSpeed(next)
  }
  return [speed, changeSpeed]
}

export function VoiceLesson({ item, onFinish }) {
  const audio = useRef(null)
  const transcript = useId()
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState(false)
  const [duration, setDuration] = useState(0)
  const [position, setPosition] = useState(0)
  const [speed, changeSpeed] = useSpeed(audio)

  useEffect(() => {
    const player = audio.current
    return () => player.pause()
  }, [])

  // Keep a podcast segment on one source even if the offline worker takes
  // control halfway through playback and the listener seeks ahead.
  const podcast = Boolean(onFinish)
  useEffect(() => {
    if (!podcast) return
    const player = audio.current
    const controller = new AbortController()
    const path = `/voice/${item.id}.mp3`
    let url
    fetch(path, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Clip unavailable')
        return response.blob()
      })
      .then((blob) => {
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        player.src = url
      })
      .catch(() => {
        if (!controller.signal.aborted) player.src = path
      })
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [item.id, podcast])

  function toggle() {
    const player = audio.current
    if (!player.paused) return player.pause()
    if (error) player.load()
    setError(false)
    if (finished) player.currentTime = 0
    player.playbackRate = speed
    player.play().catch((e) => {
      if (e.name !== 'AbortError') {
        setPlaying(false)
        setError(true)
        setExpanded(true)
      }
    })
  }

  const Icon = playing ? Pause : finished ? RotateCcw : Play
  return (
    <section className="voice" aria-label="Lesson audio">
      <audio
        ref={audio}
        preload="metadata"
        src={podcast ? undefined : `/voice/${item.id}.mp3`}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
        onPlay={() => {
          setFinished(false)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setFinished(true)
          onFinish?.()
        }}
        onError={() => {
          setPlaying(false)
          setError(true)
          setExpanded(true)
        }}
      />
      <div className="voiceControls">
        <button className="listen" onClick={toggle} disabled={podcast && !duration && !error}>
          <Icon fill={finished ? 'none' : 'currentColor'} />
          {error
            ? 'Retry'
            : podcast && !duration
              ? 'Loading'
              : playing
                ? 'Pause'
                : finished
                  ? 'Replay'
                  : position
                    ? 'Resume'
                    : 'Listen'}
        </button>
        <input
          type="range"
          aria-label="Lesson playback position"
          aria-valuetext={`${time(position)} of ${time(duration)}`}
          disabled={!duration || error}
          min="0"
          max={duration}
          step="0.05"
          value={position}
          onChange={(e) => {
            const value = Number(e.target.value)
            audio.current.currentTime = value
            setFinished(false)
            setPosition(value)
          }}
        />
        <span>{time(Math.ceil(Math.max(0, duration - position)))}</span>
        <button onClick={changeSpeed} aria-label={`Playback speed ${speed}x`}>
          {speed}×
        </button>
        <button
          aria-label="Transcript"
          aria-expanded={expanded}
          aria-controls={transcript}
          onClick={() => setExpanded(!expanded)}
        >
          <Captions />
        </button>
      </div>
      {error && <p role="status">Audio unavailable. Read the transcript or reconnect and retry.</p>}
      <p id={transcript} hidden={!expanded}>
        {item.text ?? narration[item.id]}
      </p>
    </section>
  )
}
