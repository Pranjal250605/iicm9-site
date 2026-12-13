import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { cups } from '../data/cups'
import { clock, dayLabel, dayOf, deadlines, deadlineWhen, FEST_END, nowHour, nowMs, rooms, slots, venueKey, type Slot } from '../lib/schedule'

const cupBy = new Map(cups.map((c) => [c.slug, c]))
const cat = (s: Slot) => (s.cup ? `var(--cat-${cupBy.get(s.cup)!.category.toLowerCase()})` : 'var(--accent-ink)')
const public_ = (s: Slot) => s.kind !== 'Practice'

/** Home-page strip: before the meet, the next deadlines and how Day 0 opens; during it, what is on now and next. */
export default function NowStrip() {
  const [h, setH] = useState(nowHour)
  useEffect(() => {
    const t = window.setInterval(() => setH(nowHour()), 60_000)
    return () => window.clearInterval(t)
  }, [])
  if (h >= FEST_END) return null

  const during = h >= 0
  const day = during ? Math.min(4, dayOf(Math.floor(h))) : 0
  const onNow = during ? slots.filter((s) => public_(s) && s.start <= h && h < s.end) : []
  const next = slots.filter((s) => public_(s) && s.start > h).slice(0, during ? 5 : 6)
  if (during && !onNow.length && !next.length) return null
  const due = deadlines.filter((d) => d.at && Date.parse(d.at) > nowMs()).slice(0, 4)

  const row = (s: Slot, live = false) => (
    <li key={`${s.title}-${s.start}-${s.venues[0]}`} style={{ '--cat': cat(s) } as CSSProperties}>
      <span className="now__time">{live ? `till ${clock(s.end)}` : clock(s.start)}
        {!live && during && dayOf(s.start) !== day && <small>Day {dayOf(s.start)}</small>}</span>
      <span className="now__what">{s.title}</span>
      <Link to={`/venues#${venueKey(s.venues[0])}`} className="now__where">{rooms(s.venues)}</Link>
    </li>
  )

  return (
    <section className="section now" aria-labelledby="now-h">
      <div className="container">
        <div className="section-head now__head">
          <h2 id="now-h" className="display">{during ? `Day ${day} is on` : 'Coming up'}</h2>
          <Link to={`/schedule?day=${day}`} className="now__all">{during ? `Full Day ${day} schedule` : 'Full schedule'} →</Link>
        </div>
        <div className="now__cols">
          {during ? (
            <div>
              <h3 className="now__label"><span className="now__pulse" aria-hidden />On now</h3>
              {onNow.length ? <ol className="now__list">{onNow.map((s) => row(s, true))}</ol> : <p className="muted">Nothing running this hour. Next up is on the right.</p>}
            </div>
          ) : (
            <div>
              <h3 className="now__label">Next deadlines</h3>
              <ol className="now__list">
                {due.map((d) => {
                  const w = deadlineWhen(d)
                  const c = cupBy.get(d.cup)
                  return (
                    <li key={`${d.event}-${d.what}`} style={{ '--cat': c ? `var(--cat-${c.category.toLowerCase()})` : undefined } as CSSProperties}>
                      <span className="now__time">{w.date}{w.time && <small>{w.time}</small>}</span>
                      <span className="now__what">{d.event}<small>{d.what}</small></span>
                      <Link to={`/events#${d.cup}`} className="now__where">{c?.short}</Link>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
          <div>
            <h3 className="now__label">{during ? 'Up next' : `Opening day, ${dayLabel(0).split(' · ')[1]}`}</h3>
            <ol className="now__list">{next.map((s) => row(s))}</ol>
            {!during && <p className="now__foot muted">Practice and soundcheck slots start earlier in the day; they are on the schedule.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
