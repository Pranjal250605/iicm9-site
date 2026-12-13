import { useEffect, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cups } from '../data/cups'
import { dayLabel, dayOf, slots, span, venueKey, type Slot } from '../lib/schedule'

type Place = { key: string; name: string; block: boolean; rows: { s: Slot; here: string[] }[] }

// stages and halls first, in the order a visitor is likely to look for them; then classroom blocks
const ORDER = ['football-ground-stage', 'mind-tree-stage', 'auditorium', 'oat', 'hall-a', 'sac-hall-peepal', 'ganga-yamuna-compound', 'alder', 'a19-conference-room']

function places(): Place[] {
  const map = new Map<string, Place>()
  slots.forEach((s) => {
    const byKey = new Map<string, string[]>()
    s.venues.forEach((v) => byKey.set(venueKey(v), [...(byKey.get(venueKey(v)) ?? []), v]))
    byKey.forEach((here, key) => {
      const block = /^a\d+$/.test(key)
      const p = map.get(key) ?? { key, name: block ? `${key.toUpperCase()} block` : here[0], block, rows: [] }
      p.rows.push({ s, here })
      map.set(key, p)
    })
  })
  const rank = (k: string) => (ORDER.includes(k) ? ORDER.indexOf(k) : 100 + Number(k.slice(1)))
  return [...map.values()].sort((a, b) => rank(a.key) - rank(b.key))
}

const cupCat = new Map(cups.map((c) => [c.slug, `var(--cat-${c.category.toLowerCase()})`]))

export default function RoomDirectory() {
  const { hash } = useLocation()
  const list = places()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(`place-${hash.slice(1)}`)
    if (!el) return
    el.scrollIntoView({ block: 'start' })
    el.classList.add('is-target')
    const t = window.setTimeout(() => el.classList.remove('is-target'), 2400)
    return () => window.clearTimeout(t)
  }, [hash])
  return (
    <section className="rooms" aria-labelledby="rooms-h">
      <div className="rooms__head">
        <h2 id="rooms-h">Every room on the schedule</h2>
        <p className="muted">What happens where, day by day. Select a slot to see it in the schedule.</p>
      </div>
      {list.map((p) => {
        const allRooms = [...new Set(p.rows.flatMap((r) => r.here))].sort()
        return (
          <div className="place" id={`place-${p.key}`} key={p.key}>
            <header className="place__head">
              <h3>{p.name}</h3>
              {p.block && <p>{allRooms.length === 1 ? 'Room' : 'Rooms'} {allRooms.map((r) => r.split('-')[1]).join(', ')}</p>}
            </header>
            <ol className="place__rows">
              {p.rows.map(({ s, here }) => {
                const d = dayOf(s.start)
                return (
                  <li key={`${s.title}-${s.start}`} style={{ '--cat': s.cup ? cupCat.get(s.cup) : 'var(--accent-ink)' } as CSSProperties}>
                    <Link to={`/schedule?day=${d}&q=${encodeURIComponent(s.event ?? s.title)}`}>
                      <span className="place__day">{dayLabel(d)}</span>
                      <span className="place__time">{span(s)}</span>
                      <span className="place__what">
                        {s.title}
                        {s.part && <small> · sitting {s.part}</small>}
                      </span>
                      {p.block && <span className="place__room">{here.length > 3 ? `${here.length} rooms` : here.map((r) => r.split('-')[1]).join(', ')}</span>}
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        )
      })}
    </section>
  )
}
