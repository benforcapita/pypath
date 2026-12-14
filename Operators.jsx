import React, { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BookOpen, Search, X } from 'lucide-react'
import { operators } from './operators.js'
import './operators.css'

const groups = ['All', ...new Set(operators.map((card) => card.group))]

export function OperatorSheet({ close }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const q = query.trim().toLowerCase()
  const matches = operators.filter(
    (card) =>
      (group === 'All' || group === card.group) &&
      (!q ||
        card.symbol.includes(q) ||
        (/[a-z0-9]/.test(q) &&
          [card.name, card.group, card.tags, card.meaning, card.example].some((s) =>
            s.toLowerCase().includes(q),
          ))),
  )
  const cards = [...matches.filter((c) => c.symbol === q), ...matches.filter((c) => c.symbol !== q)]
  return (
    <section
      className="opSheet"
      onChange={(event) => {
        const dialog = event.currentTarget.closest('dialog')
        if (dialog) dialog.scrollTop = 0
        else window.scrollTo(0, 0)
      }}
    >
      <div className="opHeading">
        <div className="row">
          <h2>Python operators</h2>
          {close ? (
            <button type="button" className="icon" aria-label="Close cheat sheet" onClick={close}>
              <X />
            </button>
          ) : (
            <a href="#Learn">Back to Learn</a>
          )}
        </div>
        <div className="opTools">
          <label>
            <Search />
            <input
              type="search"
              value={query}
              aria-label="Find an operator"
              placeholder="Try **, square or +="
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            value={group}
            aria-label="Operator category"
            onChange={(e) => setGroup(e.target.value)}
          >
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="opBody">
        <div className="row">
          <strong aria-live="polite">
            {cards.length} {cards.length === 1 ? 'card' : 'cards'}
          </strong>
          {(q || group !== 'All') && (
            <button
              onClick={() => {
                setGroup('All')
                setQuery('')
              }}
            >
              Show all
            </button>
          )}
        </div>
        {!cards.length && <p>No matching cards. Try a symbol or choose another category.</p>}
        <div className="opGrid">
          {cards.map((card) => (
            <article key={card.name} className="card opCard">
              <div className="opTitle">
                <code>{card.symbol}</code>
                <div>
                  <small>{card.group}</small>
                  <h3>{card.name}</h3>
                </div>
              </div>
              <p>{card.meaning}</p>
              <pre>{card.example}</pre>
              <div className="opResult">
                Result <code>{card.result}</code>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OperatorButton({ compact = false }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="opButton"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true)
          ref.current.showModal()
        }}
      >
        <BookOpen />
        {compact ? 'Operators' : 'Operator cheat sheet'}
      </button>
      {createPortal(
        <dialog
          ref={ref}
          className="opDialog"
          aria-label="Python operator cheat sheet"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === ref.current) ref.current.close()
          }}
        >
          {open && <OperatorSheet close={() => ref.current.close()} />}
        </dialog>,
        document.body,
      )}
    </>
  )
}
