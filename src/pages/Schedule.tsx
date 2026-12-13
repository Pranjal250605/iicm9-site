import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { days, dayOf, slots, deadlines, scheduleNotes, type Slot, type Deadline } from '../data/schedule'
import { cups, type Cup } from '../data/cups'
import { PageHero } from '../components/ui'

type Cat = Cup['category']
const CATS: Cat[] = ['Performing', 'Literary', 'Visual', 'Lifestyle']
const cupBy = new Map(cups.map((c) => [c.slug, c]))
const catVar = (c?: Cup) => (c ? `var(--cat-${c.category.toLowerCase()})` : 'var(--glacier)')

// hours are counted from 00:00 IST on 25 Dec; this is that instant in UTC
const T0 = Date.UTC(2026, 11, 24, 18, 30)
const nowHour = () => (Date.now() - T0) / 3_600_000

// each day's track runs 7 am → 4 am the next morning
const TRACK_FROM = 7
const TRACK_SPAN = 21

function clock(h: number) {
  const x = ((h % 24) + 24) % 24
  if (x === 0) return 'midnight'
  if (x === 12) return 'noon'
  return x < 12 ? `${x} am` : `${x - 12} pm`
}

/** "A10 (10 rooms), A11-1B, A13-2A/2B/2C" */
function rooms(venues: string[]) {
  if (venues.length <= 2) return venues.join(' & ')
  const groups = new Map<string, string[]>()
  venues.forEach((v) => {
    const [b, r] = v.split('-')
    groups.set(b, [...(groups.get(b) ?? []), r])
  })
  return [...groups].map(([b, rs]) => (rs.length === 1 ? `${b}-${rs[0]}` : rs.length <= 3 ? `${b}-${rs.join('/')}` : `${b} (${rs.length} rooms)`)).join(', ')
}

function matches(s: Slot, q: string) {
  if (!q) return true
  const c = s.cup ? cupBy.get(s.cup) : undefined
  return [s.title, s.event, c?.name, c?.short, ...s.venues].some((t) => t?.toLowerCase().includes(q))
}

const fmtDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })
const fmtTime = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })

export default function Schedule() {
  const [now, setNow] = useState(nowHour)
  useEffect(() => {
    const t = window.setInterval(() => setNow(nowHour()), 60_000)
    return () => window.clearInterval(t)
  }, [])
  const live = now >= 0 && now < 124
  const [day, setDay] = useState(() => (live ? Math.min(4, dayOf(Math.floor(now))) : 0))
  const [cat, setCat] = useState<Cat | 'All'>('All')
  const [practice, setPractice] = useState(true)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const visible = useMemo(
    () =>
      slots.filter((s) => {
        if (!practice && s.kind === 'Practice') return false
        if (cat !== 'All' && cupBy.get(s.cup ?? '')?.category !== cat) return false
        return matches(s, q)
      }),
    [cat, practice, q],
  )
  const perDay = days.map((d) => visible.filter((s) => dayOf(s.start) === d.n))
  const list = perDay[day]
  const d = days[day]
  const all = slots.filter((s) => dayOf(s.start) === day)
  const nComp = all.filter((s) => s.kind === 'Event').length
  const nPrac = all.filter((s) => s.kind === 'Practice').length
  const elsewhere = perDay.map((l, i) => ({ i, n: l.length })).filter((x) => x.i !== day && x.n > 0)

  return (
    <div className="page">
      <PageHero
        title="Schedule"
        lead="Five days at IIT Mandi, 25 to 29 December 2026. All times are IST. This is the schedule as of 13 December and it can still shift, so check back before your slot."
      />
      <div className="container">
        <div className="days" role="tablist" aria-label="Day">
          <span className="days__ind" style={{ width: `calc((100% - 12px - 24px) / 5)`, transform: `translateX(calc(${day} * (100% + 6px)))` }} aria-hidden />
          {days.map((x, i) => (
            <button key={x.n} role="tab" id={`day-${i}`} aria-controls="day-panel" aria-selected={i === day} className={`day-tab ${i === day ? 'is-active' : ''}`} onClick={() => setDay(i)}>
              <b>Day {x.n}</b>
              <small>{x.date} · {x.weekday.slice(0, 3)}</small>
              {(q || cat !== 'All') && <i className="day-tab__n">{perDay[i].length}</i>}
            </button>
          ))}
        </div>

        <div className="sched-tools">
          <div className="filters" role="group" aria-label="Category">
            {(['All', ...CATS] as const).map((t) => (
              <button
                key={t}
                className={`chip ${cat === t ? 'is-active' : ''}`}
                aria-pressed={cat === t}
                style={t === 'All' ? undefined : ({ '--cat': `var(--cat-${t.toLowerCase()})` } as CSSProperties)}
                onClick={() => setCat(t)}
              >
                {t !== 'All' && <span className="dot" aria-hidden />}
                {t}
              </button>
            ))}
            <button className={`chip chip--toggle ${practice ? 'is-on' : ''}`} aria-pressed={practice} onClick={() => setPractice((p) => !p)}>
              <span className="chip__box" aria-hidden />
              Practice slots
            </button>
          </div>
          <label className="sched-search">
            <span className="sr-only">Search the schedule</span>
            <svg viewBox="0 0 20 20" aria-hidden><circle cx="8.5" cy="8.5" r="5.5" /><path d="M13 13l4.5 4.5" /></svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Event, cup or room" />
          </label>
        </div>

        <div className="day-head">
          <h2>{d.weekday}, {d.date.replace('Dec', 'December')}</h2>
          <span className="muted">
            {nComp} competition slots{nPrac > 0 && ` · ${nPrac} practice`}
          </span>
        </div>

        <div className="sched" id="day-panel" role="tabpanel" aria-labelledby={`day-${day}`} key={`${day}-${cat}-${practice}-${q}`}>
          <div className="sched__axis" aria-hidden>
            {[8, 12, 16, 20, 24].map((h) => (
              <span key={h} style={{ left: `${((h - TRACK_FROM) / TRACK_SPAN) * 100}%` }}>{h === 24 ? '12 am' : clock(h)}</span>
            ))}
          </div>
          {list.length === 0 && (
            <div className="sched__empty">
              <p>Nothing on Day {d.n} matches{q ? ` “${query.trim()}”` : ' these filters'}.</p>
              {elsewhere.length > 0 && (
                <p>
                  Try{' '}
                  {elsewhere.map((x, k) => (
                    <span key={x.i}>
                      {k > 0 && ', '}
                      <button className="link" onClick={() => setDay(x.i)}>Day {x.i} ({x.n})</button>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
          )}
          {list.map((s, i) => {
            const c = s.cup ? cupBy.get(s.cup) : undefined
            const base = 24 * day
            const isLive = now >= s.start && now < s.end
            const afterMidnight = s.start - base >= 24
            return (
              <article
                key={`${s.title}-${s.start}-${s.venues[0]}`}
                className={`slot slot--${s.kind.toLowerCase()} ${isLive ? 'is-live' : ''} ${now >= s.end ? 'is-past' : ''}`}
                style={{ '--i': Math.min(i, 12), '--cat': catVar(c) } as CSSProperties}
              >
                <div className="slot__time">
                  <b>{clock(s.start)}</b>
                  <span>to {clock(s.end)}{afterMidnight ? '' : s.end - base > 24 ? ', next morning' : ''}</span>
                  <small>{afterMidnight ? 'after midnight · ' : ''}{s.end - s.start} h</small>
                </div>
                <div className="slot__main">
                  <h3>
                    {s.title}
                    {s.part && <span className="slot__part">Sitting {s.part}</span>}
                    {isLive && <span className="slot__live">On now</span>}
                  </h3>
                  <p className="slot__meta">
                    {c ? (
                      <Link to={`/events#${c.slug}`} className="slot__cup"><span className="dot" aria-hidden />{c.name}</Link>
                    ) : (
                      <span className="slot__cup slot__cup--plain">{s.kind === 'Ceremony' ? 'Ceremony' : 'Festival'}</span>
                    )}
                    {s.kind === 'Practice' && <span className="slot__kind">Practice</span>}
                  </p>
                  {s.note && <p className="slot__note">{s.note}</p>}
                </div>
                <div className="slot__venue" title={s.venues.length > 2 ? s.venues.join(', ') : undefined}>
                  {rooms(s.venues)}
                </div>
                <div className="slot__track" aria-hidden>
                  <span style={{ left: `${((s.start - base - TRACK_FROM) / TRACK_SPAN) * 100}%`, width: `${((s.end - s.start) / TRACK_SPAN) * 100}%` }} />
                </div>
              </article>
            )
          })}
        </div>

        <Deadlines />
      </div>
    </div>
  )
}

function Deadlines() {
  const now = Date.now()
  const sorted = [...deadlines].sort((a, b) => (a.at ? Date.parse(a.at) : Infinity) - (b.at ? Date.parse(b.at) : Infinity))
  const next = sorted.find((x) => x.at && Date.parse(x.at) > now)
  const isPast = (x: Deadline) => !!x.at && Date.parse(x.at) <= now
  const upcoming = sorted.filter((x) => !isPast(x))
  const past = sorted.filter(isPast).reverse()
  const row = (x: Deadline) => {
    const c = cupBy.get(x.cup)
    const t = x.at ? Date.parse(x.at) : undefined
    const done = isPast(x)
    const status = t === undefined ? 'Date to come' : done ? (/submission/i.test(x.what) ? 'Closed' : 'Out') : x === next ? 'Next up' : ''
    const when = x.when === 'date only' ? '' : x.when ?? (t !== undefined ? fmtTime.format(t).replace(':00', '').toLowerCase() : '')
    return (
      <li key={`${x.event}-${x.what}`} className={`dl ${done ? 'is-past' : ''} ${x === next ? 'is-next' : ''}`} style={{ '--cat': catVar(c) } as CSSProperties}>
        <span className="dl__date">
          <b>{t !== undefined ? fmtDate.format(t) : '—'}</b>
          {when && <small>{when}</small>}
        </span>
        <span className="dl__what">
          <b>{x.event}</b>
          <span>{x.what}</span>
        </span>
        {c && <Link to={`/events#${c.slug}`} className="dl__cup"><span className="dot" aria-hidden />{c.short}</Link>}
        <span className="dl__status">{status}</span>
      </li>
    )
  }
  return (
    <section className="deadlines" aria-labelledby="deadlines-h">
      <div className="deadlines__head">
        <h2 id="deadlines-h">Releases and deadlines</h2>
        <p className="muted">Theme releases, track submissions and online entries. Times are IST.</p>
      </div>
      <ol className="deadlines__list">{upcoming.map(row)}</ol>
      {past.length > 0 && (
        <details className="deadlines__past">
          <summary>Already out or closed ({past.length})</summary>
          <ol className="deadlines__list">{past.map(row)}</ol>
        </details>
      )}
      <ul className="deadlines__notes">
        {scheduleNotes.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </section>
  )
}
