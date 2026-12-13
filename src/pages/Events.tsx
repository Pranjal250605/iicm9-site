import { useEffect, useState, type CSSProperties } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { cupCategories, cups, totalEvents, totalPoints, type CupEvent } from '../data/cups'
import CupModal from '../components/CupModal'
import { PageHero, Reveal } from '../components/ui'
import { clock, dayOf, deadlinesForEvent, deadlineWhen, slotsForEvent } from '../lib/schedule'

type Kind = 'Any' | CupEvent['kind']
type Mode = 'Any' | CupEvent['mode']

/** Short "when" for the index: first sitting, or the submission date for online events. */
function when(e: CupEvent) {
  const runs = slotsForEvent(e.name)
  if (runs.length) {
    const ds = [...new Set(runs.map((s) => dayOf(s.start)))]
    const first = runs[0]
    return { main: ds.length > 1 ? `Days ${ds[0]}–${ds[ds.length - 1]}` : `Day ${ds[0]}`, sub: ds.length > 1 ? `from ${clock(first.start)}` : clock(first.start) }
  }
  const sub = deadlinesForEvent(e.name).find((d) => /submission/i.test(d.what) && d.at)
  if (sub) return { main: 'Online', sub: `due ${deadlineWhen(sub).date}` }
  return { main: e.mode === 'Online' ? 'Online' : 'To come', sub: '' }
}

export default function Events() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const [cat, setCat] = useState<(typeof cupCategories)[number]>('All')
  const [kind, setKind] = useState<Kind>('Any')
  const [mode, setMode] = useState<Mode>('Any')
  const open = cups.find((c) => `#${c.slug}` === hash) ?? null

  useEffect(() => {
    if (open) document.getElementById(`cup-${open.slug}`)?.scrollIntoView({ block: 'center' })
  }, [open])

  const keep = (e: CupEvent) => (kind === 'Any' || e.kind === kind) && (mode === 'Any' || e.mode === mode)
  const shown = cups.filter((c) => (cat === 'All' || c.category === cat) && c.events.some(keep))
  const nShown = shown.reduce((n, c) => n + c.events.filter(keep).length, 0)
  const openCup = (slug: string) => navigate({ hash: slug }, { replace: true })

  return (
    <div className="page">
      <PageHero
        kicker="Events"
        title="13 Cups"
        lead={`${totalEvents} events and ${totalPoints.toLocaleString('en-IN')} General Championship points across 13 cups, as set out in the official rulebook. Open any event for its rules, timings and room.`}
      />
      <div className="container">
        <div className="ev-tools">
          <div className="filters" role="group" aria-label="Category">
            {cupCategories.map((c) => (
              <button
                key={c}
                aria-pressed={cat === c}
                className={`chip ${cat === c ? 'is-active' : ''}`}
                style={c === 'All' ? undefined : ({ '--cat': `var(--cat-${c.toLowerCase()})` } as CSSProperties)}
                onClick={() => setCat(c)}
              >
                {c !== 'All' && <span className="dot" aria-hidden />}
                {c}
              </button>
            ))}
          </div>
          <div className="ev-tools__seg">
            <Seg label="Entry" value={kind} options={['Any', 'Individual', 'Group']} onChange={setKind} />
            <Seg label="Mode" value={mode} options={['Any', 'Offline', 'Online']} onChange={setMode} />
          </div>
        </div>
        <p className="ev-count muted" aria-live="polite">
          {nShown === totalEvents ? `All ${totalEvents} events` : `${nShown} of ${totalEvents} events`}
        </p>

        <div className="cup-index">
          {shown.map((c) => (
            <Reveal key={c.slug} as="section" className="cupx" id={`cup-${c.slug}`} style={{ '--cat': `var(--cat-${c.category.toLowerCase()})` } as CSSProperties}>
              <header className="cupx__head">
                <span className="cupx__n">{String(cups.indexOf(c) + 1).padStart(2, '0')}</span>
                <h2>{c.name}</h2>
                <p>
                  <span className="dot" aria-hidden />
                  {c.category} · {c.points} points
                </p>
                <button className="cupx__more" onClick={() => openCup(c.slug)} aria-haspopup="dialog">
                  Rules and timings <span aria-hidden>+</span>
                </button>
              </header>
              <ol className="cupx__events">
                {c.events.filter(keep).map((e) => {
                  const w = when(e)
                  return (
                    <li key={e.name}>
                      <button onClick={() => openCup(c.slug)} aria-haspopup="dialog">
                        <span className="cupx__name">{e.name}</span>
                        <span className="cupx__fmt">{e.kind} · {e.mode}</span>
                        <span className="cupx__when"><b>{w.main}</b>{w.sub && <small>{w.sub}</small>}</span>
                        <span className="cupx__pts">{e.points}<small> pts</small></span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </Reveal>
          ))}
          {shown.length === 0 && <p className="muted">No events match these filters.</p>}
        </div>
      </div>
      {open && <CupModal cup={open} onClose={() => navigate({ hash: '' }, { replace: true })} />}
    </div>
  )
}

function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      <span className="seg__label">{label}</span>
      {options.map((o) => (
        <button key={o} aria-pressed={value === o} className={value === o ? 'is-active' : ''} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}
