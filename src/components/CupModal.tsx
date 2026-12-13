import { useEffect, useRef, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { Cup } from '../data/cups'
import { cups } from '../data/cups'
import { site } from '../data/site'
import { Link } from 'react-router-dom'
import { dayLabel, dayOf, deadlinesForEvent, deadlineWhen, rooms, slotsForEvent, span } from '../lib/schedule'
import { Arrow, Magnetic } from './ui'

export default function CupModal({ cup, onClose }: { cup: Cup; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const n = cups.indexOf(cup) + 1
  useEffect(() => {
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cup-title">
      <div className="modal__scrim" onClick={onClose} />
      <div className="modal__card frost" data-lenis-prevent style={{ '--cat': `var(--cat-${cup.category.toLowerCase()})` } as CSSProperties}>
        <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Close">×</button>
        <p className="cup-card__meta"><span>{cup.category}</span> Cup {n} of 13 · {cup.points} points</p>
        <h2 id="cup-title" className="display">{cup.name}</h2>
        <ul className="ev-list">
          {cup.events.map((e, i) => (
            <li key={e.name} style={{ '--i': i } as CSSProperties}>
              <div className="ev__top">
                <h3>{e.name}</h3>
                <span className="ev__pts">{e.points} pts</span>
              </div>
              <p className="ev__about">{e.about}</p>
              <EventWhen event={e.name} />
              <div className="ev__meta">
                <span>{e.kind}</span>
                <span>{e.mode}</span>
                {e.teams && <span>Per IIT: {e.teams}</span>}
                {e.size && <span>Team: {e.size}</span>}
                {e.duration && <span>{e.duration}</span>}
                <a href={`${site.rulebookUrl}#page=${e.page}`} target="_blank" rel="noreferrer">Rules, p. {e.page} ↗</a>
              </div>
            </li>
          ))}
        </ul>
        <p className="muted" style={{ fontSize: 14, margin: 0 }}>Points are General Championship event points. Full rules, judging criteria and penalties are in the official rulebook.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
          <Magnetic href={`${site.rulebookUrl}#page=${cup.page}`} target="_blank" rel="noreferrer">{cup.short} rules (p. {cup.page}) <Arrow /></Magnetic>
          <Magnetic to="/schedule" variant="ghost">Schedule</Magnetic>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** When and where an event runs, from the schedule sheet, plus its releases and deadlines. */
function EventWhen({ event }: { event: string }) {
  const runs = slotsForEvent(event)
  const due = deadlinesForEvent(event)
  if (!runs.length && !due.length) return null
  return (
    <ul className="ev__when">
      {runs.map((s) => {
        const d = dayOf(s.start)
        return (
          <li key={`${s.start}-${s.venues[0]}`}>
            <Link to={`/schedule?day=${d}&q=${encodeURIComponent(event)}`}>
              <b>{dayLabel(d)}</b>
              <span>{span(s)}</span>
              <span>{rooms(s.venues)}</span>
              {s.title !== event && <em>{s.title}</em>}
              {s.part && <em>Sitting {s.part}</em>}
            </Link>
          </li>
        )
      })}
      {due.map((d) => {
        const w = deadlineWhen(d)
        return (
          <li key={d.what} className="ev__due">
            <b>{d.what}</b>
            <span>{w.date ? `${w.date}${w.time ? `, ${w.time}` : ''}` : 'Date to come'}</span>
          </li>
        )
      })}
    </ul>
  )
}
