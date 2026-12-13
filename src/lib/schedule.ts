import { slots, deadlines, dayOf, days, type Slot, type Deadline } from '../data/schedule'

// schedule hours are counted from 00:00 IST on 25 Dec 2026; this is that instant in UTC
export const T0 = Date.UTC(2026, 11, 24, 18, 30)
export const FEST_END = 124 // 4 am on 30 Dec, when the last day's slots are over
// in dev, ?now=2026-12-27T14:00+05:30 pretends it is that moment (for checking the live views)
const fakeNow = () => {
  if (!import.meta.env.DEV || typeof window === 'undefined') return undefined
  const v = new URLSearchParams(window.location.search).get('now')
  return v ? Date.parse(v) : undefined
}
export const nowMs = () => fakeNow() ?? Date.now()
export const nowHour = () => (nowMs() - T0) / 3_600_000
export const hourToMs = (h: number) => T0 + h * 3_600_000

export function clock(h: number) {
  const x = ((h % 24) + 24) % 24
  if (x === 0) return 'midnight'
  if (x === 12) return 'noon'
  return x < 12 ? `${x} am` : `${x - 12} pm`
}

/** "9 am to 1 am" */
export const span = (s: Slot) => `${clock(s.start)} to ${clock(s.end)}`

/** "Day 2 · Sun 27 Dec" */
export const dayLabel = (n: number) => `Day ${n} · ${days[n].weekday.slice(0, 3)} ${days[n].date}`

/** Competition slots for one event (practice excluded), in time order. */
export const slotsForEvent = (event: string) => slots.filter((s) => s.event === event && s.kind === 'Event')
export const deadlinesForEvent = (event: string) => deadlines.filter((d) => d.event === event)

/** Where a room is listed on the Venues page: classrooms by block (A13-1A → a13), other venues by name. */
export function venueKey(v: string) {
  const block = v.match(/^(A\d+)-/)
  return (block ? block[1] : v).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** "A10 (10 rooms), A11-1B, A13-2A/2B/2C" */
export function rooms(venues: string[]) {
  if (venues.length <= 2) return venues.join(' & ')
  const groups = new Map<string, string[]>()
  venues.forEach((v) => {
    const [b, r] = v.split('-')
    groups.set(b, [...(groups.get(b) ?? []), r])
  })
  return [...groups].map(([b, rs]) => (rs.length === 1 ? `${b}-${rs[0]}` : rs.length <= 3 ? `${b}-${rs.join('/')}` : `${b} (${rs.length} rooms)`)).join(', ')
}

const fmtDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })
const fmtTime = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })

/** { date: '24 Dec', time: 'end of day' } */
export function deadlineWhen(d: Deadline) {
  if (!d.at) return { date: '', time: '' }
  const t = Date.parse(d.at)
  const time = d.when === 'date only' ? '' : d.when ?? fmtTime.format(t).replace(':00', '').toLowerCase()
  return { date: fmtDate.format(t), time }
}

export { slots, deadlines, dayOf, days }
export type { Slot, Deadline }
