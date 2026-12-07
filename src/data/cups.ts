// Cups and events, from the IICM 9.0 Official Rulebook (General Championship table, pp. 3–5,
// and each event's page). `page` is the rulebook page, used for #page= deep links into the PDF.
// Cup order matches the cabins on the 3D street (Cup_01 … Cup_13) — keep it.

export type CupEvent = {
  name: string
  points: string
  kind: 'Group' | 'Individual'
  mode: 'Offline' | 'Online'
  page: number
  about: string
  teams?: string
  size?: string
  duration?: string
}

export type Cup = {
  slug: string
  name: string
  short: string
  category: 'Performing' | 'Literary' | 'Visual' | 'Lifestyle'
  points: number
  page: number
  events: CupEvent[]
  hue: string
}

const quiz = (name: string, about: string): CupEvent => ({
  name, about, points: '30', kind: 'Group', mode: 'Offline', page: 9, teams: 'Up to 6 in prelims', size: 'Up to 3',
})

export const cups: Cup[] = [
  {
    slug: 'music', name: 'Music Arts Cup', short: 'Music', category: 'Performing', points: 210, page: 51, hue: '#ff8a5c',
    events: [
      { name: 'Battle of Bands', points: '100', kind: 'Group', mode: 'Offline', page: 54, about: 'Bands perform in synchrony with instruments and vocalists, across genres.', teams: '1', size: '3–20 incl. crew', duration: 'Up to 25 min' },
      { name: 'Pair on Stage', points: '50', kind: 'Group', mode: 'Offline', page: 57, about: 'A duet with any combination of instrumentalists and vocalists, in any genre.', teams: '1', size: '2', duration: 'Up to 10 min' },
      { name: 'Solo Singing', points: '30', kind: 'Individual', mode: 'Offline', page: 59, about: 'Solo singing focused on light and Western music.', teams: '2', size: '1', duration: 'Up to 7 min' },
      { name: 'Classical Vocal Solo', points: '30', kind: 'Individual', mode: 'Offline', page: 61, about: 'Hindustani and Carnatic performances, judged together.', teams: '2', size: '1', duration: 'Up to 7 min' },
    ],
  },
  {
    slug: 'dance', name: 'Dance Arts Cup', short: 'Dance', category: 'Performing', points: 200, page: 34, hue: '#ff6f91',
    events: [
      { name: 'Group Dance', points: '100', kind: 'Group', mode: 'Offline', page: 35, about: 'A group performing as a cohesive unit with musicality, across styles and cultures.', teams: '1', size: '5–35 incl. backstage', duration: '5–15 min' },
      { name: 'Just Duet', points: '50', kind: 'Group', mode: 'Offline', page: 37, about: 'Two dancers choreographing a synchronised routine together.', teams: 'Up to 2', size: '2', duration: '6 min' },
      { name: 'Street Battle', points: '50', kind: 'Group', mode: 'Offline', page: 39, about: 'Freestyle battles across street styles: locking, popping, breaking and more.', teams: '1', size: '1–10' },
    ],
  },
  {
    slug: 'theatre', name: 'Theatre Arts Cup', short: 'Theatre', category: 'Performing', points: 280, page: 41, hue: '#e2604a',
    events: [
      { name: 'Street Play', points: '100', kind: 'Group', mode: 'Offline', page: 41, about: 'A live play performed in an outdoor public space.', teams: '1', size: '5–30', duration: '15–30 min' },
      { name: 'Stage Play', points: '100', kind: 'Group', mode: 'Offline', page: 44, about: 'A story brought to life on stage through dialogue, expression and action.', teams: '1', size: 'Up to 30 incl. crew', duration: '55–70 min' },
      { name: 'Mono Acting', points: '30', kind: 'Group', mode: 'Offline', page: 47, about: 'A monologue delivered by a single actor.', teams: '2', size: '1 actor + up to 5 support', duration: '5–12 min' },
      { name: 'Mime', points: '50', kind: 'Group', mode: 'Offline', page: 49, about: 'A skit performed entirely in mime.', teams: '1', size: '5–12 incl. crew', duration: '5–12 min' },
    ],
  },
  {
    slug: 'quiz', name: 'Quiz Cup', short: 'Quiz', category: 'Literary', points: 210, page: 9, hue: '#8fb8ff',
    events: [
      quiz('General Quiz', 'Anything and everything under the sun.'),
      quiz('Sports Quiz', 'The whole sporting universe, from Ashe to the Ashes.'),
      quiz('Sci-Biz-Tech Quiz', 'Science, business and technology, from breakthroughs to the latest trends.'),
      quiz('HELM Quiz', 'History, Etymology, Language and Mythology.'),
      quiz('TLC Quiz', 'Travelling, Living and Culture.'),
      quiz('MELA Quiz', 'Music, Entertainment, Literature and Art.'),
      quiz('India Quiz', "India's culture, art, history, sports and beyond."),
    ],
  },
  {
    slug: 'literary', name: 'Literary Arts Cup', short: 'Literary', category: 'Literary', points: 180, page: 12, hue: '#bfd9f2',
    events: [
      { name: 'Hindi Story Writing', points: '30', kind: 'Individual', mode: 'Offline', page: 12, about: 'Write a 1000–2000 word short story in Hindi on the spot, from a prompt.', teams: 'Up to 2', size: '1', duration: '4 hours' },
      { name: 'English Story Writing', points: '30', kind: 'Individual', mode: 'Offline', page: 14, about: 'Write a 1000–2000 word short story in English on the spot, from a prompt.', teams: 'Up to 2', size: '1', duration: '4 hours' },
      { name: 'Hindi Poetry Writing', points: '30', kind: 'Individual', mode: 'Offline', page: 16, about: 'Write a 100–250 word poem in Hindi on the spot, from a prompt.', teams: 'Up to 2', size: '1', duration: '2 hours' },
      { name: 'English Poetry Writing', points: '30', kind: 'Individual', mode: 'Offline', page: 18, about: 'Write a 100–250 word poem in English on the spot, from a prompt.', teams: 'Up to 2', size: '1', duration: '2 hours' },
      { name: 'Cryptic Crossword', points: '30', kind: 'Group', mode: 'Offline', page: 20, about: 'Decipher cryptic clues to fill the grid.', teams: 'Up to 4', size: '1–2', duration: '1 hr prelims, 2 hr finals' },
      { name: 'Scrabble', points: '30', kind: 'Individual', mode: 'Offline', page: 21, about: 'A multi-round tournament on physical boards, under WESPA rules.', teams: '2 players', size: '1', duration: '44 min per game' },
    ],
  },
  {
    slug: 'speaking', name: 'Speaking Arts Cup', short: 'Speaking', category: 'Literary', points: 220, page: 22, hue: '#a4c8ff',
    events: [
      { name: 'Hindi Slam Poetry', points: '30', kind: 'Individual', mode: 'Offline', page: 22, about: 'Perform your own original poetry. No set theme.', teams: 'Up to 2', size: '1', duration: '5:30 per performance' },
      { name: 'English Slam Poetry', points: '30', kind: 'Individual', mode: 'Offline', page: 24, about: 'Perform your own original poetry. No set theme.', teams: 'Up to 2', size: '1', duration: '5:30 per performance' },
      { name: 'Mushaira', points: '30', kind: 'Individual', mode: 'Offline', page: 26, about: 'Recite your own original poetry. No set theme.', teams: 'Up to 2', size: '1', duration: '5:30 per performance' },
      { name: 'Asian Parliamentary Debate', points: '75 + 15', kind: 'Group', mode: 'Offline', page: 28, about: 'Three-member teams debate in the Asian Parliamentary format. Each team also sends two adjudicators.', teams: '1', size: '3 + 2 adjudicators', duration: '2 days' },
      { name: 'Just A Minute', points: '40', kind: 'Individual', mode: 'Offline', page: 30, about: 'Speak on a topic for a minute under standard JAM objection rules.', teams: '5', size: '1' },
    ],
  },
  {
    slug: 'comedy', name: 'Comedy Arts Cup', short: 'Comedy', category: 'Performing', points: 80, page: 31, hue: '#ffc46b',
    events: [
      { name: 'Stand Up Comedy', points: '40', kind: 'Individual', mode: 'Offline', page: 32, about: 'Perform a stand-up set in front of a live audience.', teams: '3', size: '1', duration: 'Up to 8 min' },
      { name: 'Improv Battle', points: '40', kind: 'Group', mode: 'Offline', page: 33, about: 'Unscripted comedy, improvised live from audience suggestions.', teams: 'Up to 2', size: '3–4' },
    ],
  },
  {
    slug: 'fine-arts', name: 'Fine Arts Cup', short: 'Fine Arts', category: 'Visual', points: 200, page: 69, hue: '#ffb35c',
    events: [
      { name: 'Live Sketching', points: '50', kind: 'Individual', mode: 'Offline', page: 70, about: 'A pencil sketch of an inanimate object, judged on proportion and likeness.', teams: '3', size: '1', duration: '4 hours' },
      { name: 'Canvas Painting', points: '50', kind: 'Individual', mode: 'Offline', page: 72, about: 'Acrylic painting on canvas to a given theme.', teams: '3', size: '1', duration: '4 hours' },
      { name: 'Charcoal Art', points: '50', kind: 'Group', mode: 'Offline', page: 74, about: 'Artwork in charcoal only, to a given theme.', teams: '1', size: '2–3', duration: '4 hours' },
      { name: 'Costume Design', points: '50', kind: 'Group', mode: 'Offline', page: 76, about: 'Design and make a costume for one of your team members.', teams: '1', size: 'Up to 6', duration: '4 hours' },
    ],
  },
  {
    slug: 'digital-arts', name: 'Digital Arts Cup', short: 'Digital', category: 'Visual', points: 170, page: 78, hue: '#7ee0ff',
    events: [
      { name: 'Photoshop Battle', points: '30', kind: 'Group', mode: 'Offline', page: 78, about: 'Edit a set of stock images in Photoshop within 6 hours.', teams: '1', size: '3', duration: '6 hours' },
      { name: '3D Sculpting Battle', points: '30', kind: 'Group', mode: 'Offline', page: 80, about: 'Sculpt and render a complete 3D model within 6 hours.', teams: '1', size: '1–2', duration: '6 hours' },
      { name: 'Graphic Design Competition', points: '30', kind: 'Individual', mode: 'Online', page: 82, about: 'Submit a design for the given theme and problem statement.', teams: 'Up to 2 entries', size: '1' },
      { name: '3D Animation Competition', points: '30', kind: 'Group', mode: 'Online', page: 84, about: 'Turn a given base animation into a 3D simulation of a natural phenomenon.', teams: '1', size: 'No limit' },
      { name: 'Design Marathon', points: '50', kind: 'Group', mode: 'Offline', page: 87, about: 'A day-long run of design projects, one after another.', teams: '1', size: '6', duration: '24 hours' },
    ],
  },
  {
    slug: 'photography', name: 'Photography Cup', short: 'Photography', category: 'Visual', points: 170, page: 89, hue: '#d7e6ff',
    events: [
      { name: 'Street Photography', points: '50', kind: 'Group', mode: 'Offline', page: 89, about: 'Photographs taken on the streets, on a given theme.', teams: '1', size: 'Up to 6' },
      { name: 'Themed Photography', points: '60', kind: 'Group', mode: 'Online', page: 94, about: 'Photographs on the themes announced.', teams: '1', size: 'No limit' },
      { name: 'Photostory Competition', points: '60', kind: 'Group', mode: 'Online', page: 92, about: 'Tell a story in 5 to 15 photographs with captions.', teams: '1', size: 'No limit' },
    ],
  },
  {
    slug: 'film', name: 'Filmmaking Arts Cup', short: 'Film', category: 'Visual', points: 200, page: 63, hue: '#9fa8ff',
    events: [
      { name: '51 Hour Short Filmmaking', points: '100', kind: 'Group', mode: 'Offline', page: 63, about: 'Script, shoot and edit a 3–8 minute film on a theme, all within 51 hours.', teams: '1', size: '4–17 crew' },
      { name: 'Online Short Filmmaking', points: '100', kind: 'Group', mode: 'Online', page: 66, about: 'A 4–15 minute short film on the announced theme.', teams: '1', size: 'No limit' },
    ],
  },
  {
    slug: 'fashion', name: 'Fashion Cup', short: 'Fashion', category: 'Lifestyle', points: 100, page: 96, hue: '#ff9fc4',
    events: [
      { name: 'Fashion Show', points: '70', kind: 'Group', mode: 'Offline', page: 96, about: 'A runway showcase of clothing and accessories.', teams: '1', size: '8–16 performers', duration: 'Up to 15 min' },
      { name: 'Online Modelling Competition', points: '30', kind: 'Individual', mode: 'Online', page: 98, about: 'Submit five editorial shots on the announced theme.', teams: 'Up to 3 entries', size: '1' },
    ],
  },
  {
    slug: 'culinary', name: 'Culinary Arts Cup', short: 'Culinary', category: 'Lifestyle', points: 90, page: 100, hue: '#ffa36b',
    events: [
      { name: 'Cook Off', points: '30', kind: 'Group', mode: 'Offline', page: 104, about: 'Cook two dishes from a fixed pantry, around a given theme.', teams: '1', size: '2', duration: '2 hours' },
      { name: 'Tag Team', points: '30', kind: 'Group', mode: 'Offline', page: 102, about: 'A cooking relay: teammates take turns at the stove every 15 minutes.', teams: '1', size: '2', duration: '1 hour' },
      { name: 'Mixology', points: '30', kind: 'Group', mode: 'Offline', page: 106, about: 'Three mocktails built around a given colour palette and theme.', teams: '1', size: '2' },
    ],
  },
]

export const cupCategories = ['All', 'Performing', 'Literary', 'Visual', 'Lifestyle'] as const
export const totalEvents = cups.reduce((n, c) => n + c.events.length, 0)
export const totalPoints = cups.reduce((n, c) => n + c.points, 0)

/** Rulebook sections that are not a single cup. */
export const rulebookSections = [
  { label: 'Definitions', page: 2 },
  { label: 'General Championship points', page: 3 },
  { label: 'General Rules', page: 6 },
  { label: 'Stage dimensions', page: 109 },
]
