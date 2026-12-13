// IICM 9.0 schedule, generated from the events team's sheet ("Schedule" + "Submission and release
// deadline" tabs, as of 13 Dec 2026). Buffer/padding cells are left out.
//
// `start` / `end` are whole hours counted from 00:00 IST on 25 Dec 2026, so 33 = 9 am on 26 Dec and
// 50 = 2 am on 27 Dec. Each slot belongs to the festival day it starts on; late-night slots run past
// midnight but stay on their day, as in the sheet (a day there runs 4 am to 4 am).

export type SlotKind = 'Event' | 'Practice' | 'Ceremony' | 'Other'

export type Slot = {
  title: string
  /** Event name exactly as in cups.ts, when the slot is a competition or its practice. */
  event?: string
  /** Cup slug from cups.ts. */
  cup?: string
  kind: SlotKind
  start: number
  end: number
  venues: string[]
  /** "1 of 2" when an event runs in two sittings on the same day. */
  part?: string
  note?: string
}

export type Day = { n: number; date: string; weekday: string }

export const days: Day[] = [
  { n: 0, date: '25 Dec', weekday: 'Friday' },
  { n: 1, date: '26 Dec', weekday: 'Saturday' },
  { n: 2, date: '27 Dec', weekday: 'Sunday' },
  { n: 3, date: '28 Dec', weekday: 'Monday' },
  { n: 4, date: '29 Dec', weekday: 'Tuesday' },
]

/** Festival day a slot belongs to (days turn over at 4 am). */
export const dayOf = (h: number) => (h < 28 ? 0 : Math.floor((h - 4) / 24))

export const slots: Slot[] = [
  // Day 0
  { title: 'Group Dance practice', event: 'Group Dance', cup: 'dance', kind: 'Practice', start: 8, end: 15, venues: ['Football Ground stage'] },
  { title: 'Stage Play practice', event: 'Stage Play', cup: 'theatre', kind: 'Practice', start: 9, end: 21, venues: ['Auditorium'] },
  { title: 'Battle of Bands soundcheck', event: 'Battle of Bands', cup: 'music', kind: 'Practice', start: 9, end: 22, venues: ['Mind Tree stage'] },
  { title: 'Cryptic Crossword', event: 'Cryptic Crossword', cup: 'literary', kind: 'Event', start: 10, end: 14, venues: ['A17-2A', 'A17-2B'] },
  { title: 'Camera registration: Filmmaking and Photography', kind: 'Other', start: 11, end: 17, venues: ['A13-1A'] },
  { title: 'Solo Singing', event: 'Solo Singing', cup: 'music', kind: 'Event', start: 11, end: 21, venues: ['Hall A'] },
  { title: 'Charcoal Art', event: 'Charcoal Art', cup: 'fine-arts', kind: 'Event', start: 12, end: 18, venues: ['SAC Hall (Peepal)'] },
  { title: 'Street Play practice', event: 'Street Play', cup: 'theatre', kind: 'Practice', start: 12, end: 27, venues: ['Ganga-Yamuna Compound'] },
  { title: 'Hindi Story Writing', event: 'Hindi Story Writing', cup: 'literary', kind: 'Event', start: 13, end: 17, venues: ['A17-1B'] },
  { title: 'Scrabble', event: 'Scrabble', cup: 'literary', kind: 'Event', start: 15, end: 26, venues: ['A19 Conference Room'] },
  { title: '3D Sculpting Battle', event: '3D Sculpting Battle', cup: 'digital-arts', kind: 'Event', start: 17, end: 23, venues: ['A11-1A', 'A11-1B'] },
  { title: 'Group Dance', event: 'Group Dance', cup: 'dance', kind: 'Event', start: 17, end: 24, venues: ['Football Ground stage'] },
  { title: 'Mime practice', event: 'Mime', cup: 'theatre', kind: 'Practice', start: 22, end: 25, venues: ['Auditorium'] },
  // Day 1
  { title: 'Live Sketching', event: 'Live Sketching', cup: 'fine-arts', kind: 'Event', start: 32, end: 37, venues: ['SAC Hall (Peepal)'] },
  { title: 'General Quiz', event: 'General Quiz', cup: 'quiz', kind: 'Event', start: 32, end: 38, venues: ['A18-1', 'A18-2'] },
  { title: 'Group Dance practice', event: 'Group Dance', cup: 'dance', kind: 'Practice', start: 32, end: 40, venues: ['Football Ground stage'] },
  { title: 'Mono Acting', event: 'Mono Acting', cup: 'theatre', kind: 'Event', start: 32, end: 46, venues: ['Auditorium'] },
  { title: 'Battle of Bands soundcheck', event: 'Battle of Bands', cup: 'music', kind: 'Practice', start: 33, end: 37, venues: ['Mind Tree stage'] },
  { title: 'Mushaira', event: 'Mushaira', cup: 'speaking', kind: 'Event', start: 33, end: 41, venues: ['A13-3A'] },
  { title: 'Street Play', event: 'Street Play', cup: 'theatre', kind: 'Event', start: 33, end: 44, venues: ['Ganga-Yamuna Compound'] },
  { title: 'Asian Parliamentary Debate', event: 'Asian Parliamentary Debate', cup: 'speaking', kind: 'Event', start: 33, end: 47, venues: ['A11-1B', 'A10-1A', 'A10-1B', 'A10-1C', 'A10-1D', 'A10-2A', 'A10-2B', 'A10-2C', 'A10-3A', 'A10-3B', 'A10-3C', 'A13-2A', 'A13-2B', 'A13-2C'] },
  { title: 'Mixology', event: 'Mixology', cup: 'culinary', kind: 'Event', start: 34, end: 36, venues: ['Alder'], part: '1 of 2' },
  { title: 'Design Marathon', event: 'Design Marathon', cup: 'digital-arts', kind: 'Event', start: 34, end: 58, venues: ['A11-1A'], note: 'A 24-hour run: problem statement at 10 am, submissions by 10 am on 27 Dec.' },
  { title: 'Mixology', event: 'Mixology', cup: 'culinary', kind: 'Event', start: 37, end: 39, venues: ['Alder'], part: '2 of 2' },
  { title: 'Costume Design', event: 'Costume Design', cup: 'fine-arts', kind: 'Event', start: 38, end: 45, venues: ['SAC Hall (Peepal)'] },
  { title: 'Pair on Stage', event: 'Pair on Stage', cup: 'music', kind: 'Event', start: 38, end: 47, venues: ['Mind Tree stage'] },
  { title: 'English Poetry Writing', event: 'English Poetry Writing', cup: 'literary', kind: 'Event', start: 39, end: 41, venues: ['A17-1B'] },
  { title: 'Group Dance', event: 'Group Dance', cup: 'dance', kind: 'Event', start: 41, end: 48, venues: ['Football Ground stage'] },
  { title: 'Sports Quiz', event: 'Sports Quiz', cup: 'quiz', kind: 'Event', start: 42, end: 48, venues: ['A18-1', 'A18-2'] },
  { title: 'English Story Writing', event: 'English Story Writing', cup: 'literary', kind: 'Event', start: 44, end: 48, venues: ['A17-1B'] },
  { title: 'Mime', event: 'Mime', cup: 'theatre', kind: 'Event', start: 47, end: 51, venues: ['Auditorium'] },
  // Day 2
  { title: 'Stage Play', event: 'Stage Play', cup: 'theatre', kind: 'Event', start: 56, end: 70, venues: ['Auditorium'] },
  { title: 'English Slam Poetry', event: 'English Slam Poetry', cup: 'speaking', kind: 'Event', start: 57, end: 65, venues: ['A13-3A'] },
  { title: 'Street Play', event: 'Street Play', cup: 'theatre', kind: 'Event', start: 57, end: 68, venues: ['Ganga-Yamuna Compound'] },
  { title: 'Asian Parliamentary Debate', event: 'Asian Parliamentary Debate', cup: 'speaking', kind: 'Event', start: 57, end: 71, venues: ['A11-1B', 'A10-1A', 'A10-1B', 'A10-1C', 'A10-1D', 'A10-2A'] },
  { title: 'Stand Up Comedy', event: 'Stand Up Comedy', cup: 'comedy', kind: 'Event', start: 57, end: 73, venues: ['A13-1A'] },
  { title: 'Tag Team', event: 'Tag Team', cup: 'culinary', kind: 'Event', start: 58, end: 60, venues: ['Alder'], part: '1 of 2' },
  { title: 'Sci-Biz-Tech Quiz', event: 'Sci-Biz-Tech Quiz', cup: 'quiz', kind: 'Event', start: 58, end: 64, venues: ['A18-1', 'A18-2'] },
  { title: 'Fashion Show practice', event: 'Fashion Show', cup: 'fashion', kind: 'Practice', start: 58, end: 68, venues: ['Football Ground stage'] },
  { title: 'Hindi Poetry Writing', event: 'Hindi Poetry Writing', cup: 'literary', kind: 'Event', start: 59, end: 61, venues: ['A17-1B'] },
  { title: 'Battle of Bands', event: 'Battle of Bands', cup: 'music', kind: 'Event', start: 59, end: 67, venues: ['Mind Tree stage'] },
  { title: 'Just Duet practice', event: 'Just Duet', cup: 'dance', kind: 'Practice', start: 59, end: 69, venues: ['OAT'] },
  { title: 'Tag Team', event: 'Tag Team', cup: 'culinary', kind: 'Event', start: 60, end: 62, venues: ['Alder'], part: '2 of 2' },
  { title: 'Canvas Painting', event: 'Canvas Painting', cup: 'fine-arts', kind: 'Event', start: 60, end: 65, venues: ['SAC Hall (Peepal)'] },
  { title: 'India Quiz', event: 'India Quiz', cup: 'quiz', kind: 'Event', start: 66, end: 72, venues: ['A18-1', 'A18-2'] },
  { title: 'Mime', event: 'Mime', cup: 'theatre', kind: 'Event', start: 71, end: 75, venues: ['Auditorium'] },
  // Day 3
  { title: 'MELA Quiz', event: 'MELA Quiz', cup: 'quiz', kind: 'Event', start: 79, end: 85, venues: ['A18-1', 'A18-2'] },
  { title: 'Stage Play', event: 'Stage Play', cup: 'theatre', kind: 'Event', start: 80, end: 88, venues: ['Auditorium'], part: '1 of 2' },
  { title: 'Cook Off', event: 'Cook Off', cup: 'culinary', kind: 'Event', start: 81, end: 84, venues: ['Alder'], part: '1 of 2' },
  { title: 'Just A Minute', event: 'Just A Minute', cup: 'speaking', kind: 'Event', start: 81, end: 89, venues: ['A13-1A'] },
  { title: 'Hindi Slam Poetry', event: 'Hindi Slam Poetry', cup: 'speaking', kind: 'Event', start: 82, end: 90, venues: ['A13-3A'] },
  { title: 'Improv Battle', event: 'Improv Battle', cup: 'comedy', kind: 'Event', start: 82, end: 97, venues: ['A11-1A'] },
  { title: 'Battle of Bands', event: 'Battle of Bands', cup: 'music', kind: 'Event', start: 83, end: 91, venues: ['Mind Tree stage'] },
  { title: 'Cook Off', event: 'Cook Off', cup: 'culinary', kind: 'Event', start: 85, end: 88, venues: ['Alder'], part: '2 of 2' },
  { title: 'Fashion Show', event: 'Fashion Show', cup: 'fashion', kind: 'Event', start: 85, end: 94, venues: ['Football Ground stage'] },
  { title: 'TLC Quiz', event: 'TLC Quiz', cup: 'quiz', kind: 'Event', start: 86, end: 93, venues: ['A18-2', 'A18-1'], note: 'A18-2 throughout; A18-1 until 4 pm.' },
  { title: 'SPIC MACAY event', kind: 'Other', start: 89, end: 94, venues: ['Auditorium'] },
  { title: 'Film screening: online entries', event: 'Online Short Filmmaking', cup: 'film', kind: 'Event', start: 89, end: 95, venues: ['A18-1'] },
  { title: 'Just Duet', event: 'Just Duet', cup: 'dance', kind: 'Event', start: 90, end: 99, venues: ['OAT'] },
  { title: 'Stage Play', event: 'Stage Play', cup: 'theatre', kind: 'Event', start: 95, end: 98, venues: ['Auditorium'], part: '2 of 2' },
  // Day 4
  { title: 'HELM Quiz', event: 'HELM Quiz', cup: 'quiz', kind: 'Event', start: 104, end: 110, venues: ['A18-2', 'A18-1'], note: 'A18-2 throughout; A18-1 until 10 am.' },
  { title: 'Stage Play', event: 'Stage Play', cup: 'theatre', kind: 'Event', start: 104, end: 112, venues: ['Auditorium'] },
  { title: 'Just A Minute', event: 'Just A Minute', cup: 'speaking', kind: 'Event', start: 105, end: 113, venues: ['A13-1A'] },
  { title: 'Classical Vocal Solo', event: 'Classical Vocal Solo', cup: 'music', kind: 'Event', start: 105, end: 116, venues: ['Hall A'] },
  { title: 'Photoshop Battle', event: 'Photoshop Battle', cup: 'digital-arts', kind: 'Event', start: 106, end: 112, venues: ['A11-1A', 'A11-1B'] },
  { title: 'Film screening: offline entries', event: '51 Hour Short Filmmaking', cup: 'film', kind: 'Event', start: 107, end: 113, venues: ['A18-1'] },
  { title: 'Street Battle', event: 'Street Battle', cup: 'dance', kind: 'Event', start: 108, end: 113, venues: ['Ganga-Yamuna Compound'] },
  { title: 'Closing Ceremony', kind: 'Ceremony', start: 113, end: 115, venues: ['Auditorium'] },
  { title: 'Pronite', kind: 'Ceremony', start: 115, end: 119, venues: ['Football Ground stage'] },
]

export type Deadline = {
  cup: string
  event: string
  what: string
  /** IST, ISO 8601. Omitted when the sheet gives no date yet. */
  at?: string
  /** How to show the time when the sheet gives "EOD" or no exact hour. */
  when?: string
}

const IST = '+05:30'
const eod = (d: string) => `2026-12-${d}T23:59:00${IST}`

export const deadlines: Deadline[] = [
  { cup: 'film', event: 'Online Short Filmmaking', what: 'Theme release', at: `2026-12-03T21:00:00${IST}` },
  { cup: 'fine-arts', event: 'Costume Design', what: 'Theme release', at: `2026-12-03T22:47:00${IST}` },
  { cup: 'fashion', event: 'Fashion Show', what: 'Theme release', at: `2026-12-04T11:11:00${IST}` },
  { cup: 'fashion', event: 'Online Modelling Competition', what: 'Theme release', at: `2026-12-04T11:11:00${IST}` },
  { cup: 'photography', event: 'Photostory Competition', what: 'Theme release', at: `2026-12-04T19:02:00${IST}` },
  { cup: 'culinary', event: 'Cook Off', what: 'Theme release', at: `2026-12-04T00:00:00${IST}`, when: 'date only' },
  { cup: 'culinary', event: 'Mixology', what: 'Theme and colour palette release', at: `2026-12-04T00:00:00${IST}`, when: 'date only' },
  { cup: 'culinary', event: 'Tag Team', what: 'Special ingredient list', at: `2026-12-05T00:00:00${IST}`, when: 'date only' },
  { cup: 'photography', event: 'Themed Photography', what: 'Theme release', at: `2026-12-06T00:00:00${IST}`, when: 'date only' },
  { cup: 'digital-arts', event: '3D Animation Competition', what: 'Theme release', at: `2026-12-06T23:03:00${IST}` },
  { cup: 'fine-arts', event: 'Canvas Painting', what: 'Theme release', at: `2026-12-07T00:41:00${IST}` },
  { cup: 'digital-arts', event: 'Graphic Design Competition', what: 'Theme release', at: `2026-12-09T14:45:00${IST}` },
  { cup: 'dance', event: 'Group Dance', what: 'Track submission', at: eod('17'), when: 'end of day' },
  { cup: 'dance', event: 'Just Duet', what: 'Track submission', at: eod('18'), when: 'end of day' },
  { cup: 'theatre', event: 'Stage Play', what: 'Play details and requirements', at: eod('20'), when: 'end of day' },
  { cup: 'theatre', event: 'Mono Acting', what: 'Requirements', at: eod('20'), when: 'end of day' },
  { cup: 'fashion', event: 'Fashion Show', what: 'Track submission', at: eod('24'), when: 'end of day' },
  { cup: 'photography', event: 'Themed Photography', what: 'Submission', at: eod('24'), when: 'end of day' },
  { cup: 'photography', event: 'Photostory Competition', what: 'Submission', at: eod('24'), when: 'end of day' },
  { cup: 'film', event: 'Online Short Filmmaking', what: 'Submission', at: `2026-12-25T18:00:00${IST}` },
  { cup: 'photography', event: 'Street Photography', what: 'Theme release', at: `2026-12-25T18:00:00${IST}` },
  { cup: 'film', event: '51 Hour Short Filmmaking', what: 'Theme release; the 51 hours start', at: `2026-12-25T21:00:00${IST}` },
  { cup: 'fashion', event: 'Online Modelling Competition', what: 'Submission', at: eod('25'), when: 'end of day' },
  { cup: 'digital-arts', event: 'Design Marathon', what: 'Problem statement', at: `2026-12-26T10:00:00${IST}` },
  { cup: 'digital-arts', event: 'Design Marathon', what: 'Submission', at: `2026-12-27T10:00:00${IST}` },
  { cup: 'digital-arts', event: '3D Animation Competition', what: 'Submission', at: eod('27'), when: 'end of day' },
  { cup: 'photography', event: 'Street Photography', what: 'Submission', at: eod('27'), when: 'end of day' },
  { cup: 'film', event: '51 Hour Short Filmmaking', what: 'Submission', at: `2026-12-28T00:00:00${IST}`, when: 'midnight, 27–28 Dec' },
  { cup: 'digital-arts', event: 'Graphic Design Competition', what: 'Submission', at: eod('28'), when: 'end of day' },
  { cup: 'speaking', event: 'Asian Parliamentary Debate', what: 'Online test for adjudicators' },
]

/** Standing notes from the sheet that are not tied to a slot. */
export const scheduleNotes = [
  'Submissions desk for Digital Arts, Filmmaking and Photography: A13-3A on Day 0.',
  'Music Arts Cup: hand in your setlist and lyric sheet (if any) at least an hour before your slot.',
]
