// ─────────────────────────────────────────────────────────────
//  Language-independent structure of the gamebook.
//  All texts live in ./bg.js, ./en.js, ./es.js (same keys).
// ─────────────────────────────────────────────────────────────

export const START_NODE = 'start'

/** Johnny's six skills (each 0..5 levels) */
export const SKILLS = ['compas', 'rasgueado', 'picado', 'pulgar', 'duende', 'spanish']
export const SKILL_ICONS = {
  compas: 'av_timer',
  rasgueado: 'back_hand',
  picado: 'touch_app',
  pulgar: 'thumb_up',
  duende: 'local_fire_department',
  spanish: 'translate'
}
export const SKILL_COLORS = {
  compas: '#e8b04a',
  rasgueado: '#d8647a',
  picado: '#4e7fa8',
  pulgar: '#5aa57a',
  duende: '#b86bd1',
  spanish: '#e08a5a'
}
/** total XP needed for level 1..5 */
export const XP_LEVELS = [8, 20, 36, 56, 80]
export const MAX_LEVEL = XP_LEVELS.length

/** Esmeralda's own bonus on her dice checks: temper, horse and pride */
export const ESME_BONUS = 3

/**
 * Unlockable abilities. Each one gives +1 on dice checks of its skill.
 *  - level: unlocked when the skill reaches that level
 *  - lesson: unlocked when that lesson's compás test is passed
 *  - story: unlocked by a story effect (fx.unlock)
 *  - all: unlocked when every guitar skill reaches that level
 */
export const UNLOCKS = [
  { id: 'falseta', icon: 'music_note', skill: 'pulgar', lesson: 'malaguenas' },
  { id: 'palmas', icon: 'sign_language', skill: 'compas', story: true },
  { id: 'golpe', icon: 'pan_tool', skill: 'rasgueado', level: 2 },
  { id: 'alzapua', icon: 'swipe_vertical', skill: 'pulgar', level: 2 },
  { id: 'tremolo', icon: 'graphic_eq', skill: 'picado', level: 3 },
  { id: 'llamada', icon: 'campaign', skill: 'compas', lesson: 'bulerias' },
  { id: 'pena', icon: 'water_drop', skill: 'duende', lesson: 'seguiriyas' },
  { id: 'bluesbulerias', icon: 'auto_awesome', skill: 'duende', story: true },
  { id: 'master', icon: 'workspace_premium', all: 3 }
]
export const GUITAR_SKILLS = ['compas', 'rasgueado', 'picado', 'pulgar', 'duende']

export const ITEMS = {
  guitar: 'music_note',
  medal: 'workspace_premium',
  letter: 'mail',
  cejilla: 'linear_scale',
  fatherguitar: 'library_music',
  carnation: 'local_florist',
  fan: 'air'
}

/** Ink illustrations available (see components/ink/illustrations.js) */
export const ILLUSTRATIONS = [
  'delta', 'johnny', 'malaga', 'theatre', 'bus', 'esmeralda', 'bandits', 'rescue',
  'meeting', 'brandy', 'abuelo', 'kitchen', 'hands', 'ride', 'bridge', 'guitar', 'concert', 'duet'
]

/**
 * Compás patterns for the trainer. labels = how the beats are counted,
 * accents = indexes (0-based) of accented beats in that order.
 */
export const COMPAS = {
  malaguenas: { labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], accents: [0, 3, 6, 9], bpm: 120, test: 100 },
  sevillanas: { labels: ['1', '2', '3', '1', '2', '3', '1', '2', '3', '1', '2', '3'], accents: [0, 3, 4, 6, 9, 10], bpm: 150, test: 120 },
  solea: { labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], accents: [2, 5, 7, 9, 11], bpm: 120, test: 100 },
  tangos: { labels: ['1', '2', '3', '4', '1', '2', '3', '4'], accents: [1, 2, 3, 5, 6, 7], bpm: 130, test: 110 },
  alegrias: { labels: ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], accents: [0, 3, 6, 8, 10], bpm: 150, test: 120 },
  bulerias: { labels: ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], accents: [0, 3, 6, 8, 10], bpm: 200, test: 150 },
  seguiriyas: { labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], accents: [0, 2, 4, 7, 10], bpm: 150, test: 120 },
  rumba: { labels: ['1', '&', '2', '&', '3', '&', '4', '&'], accents: [0, 3, 6], bpm: 220, test: 180 }
}

/**
 * Chord shapes, strings 6→1. -1 = muted, 0 = open.
 * barre: fret of the full barre (optional)
 */
export const CHORDS = {
  E: [0, 2, 2, 1, 0, 0],
  F: [1, 3, 3, 2, 1, 1],
  G: [3, 2, 0, 0, 0, 3],
  Am: [-1, 0, 2, 2, 1, 0],
  A: [-1, 0, 2, 2, 2, 0],
  A7: [-1, 0, 2, 0, 2, 0],
  Bb: [-1, 1, 3, 3, 3, 1],
  C: [-1, 3, 2, 0, 1, 0],
  Dm: [-1, -1, 0, 2, 3, 1],
  D: [-1, -1, 0, 2, 3, 2],
  E7: [0, 2, 0, 1, 0, 0],
  G7: [3, 2, 0, 0, 0, 1],
  Fmaj7: [-1, -1, 3, 2, 1, 0],
  Fmaj13: [-1, -1, 3, 2, 3, 0],
  'Dm/F': [-1, -1, 3, 2, 3, 1],
  A7b9: [-1, 0, 2, 3, 2, 0],
  'Bb(#11)': [-1, 1, 3, 3, 3, 0]
}

/**
 * Lessons, one per flamenco style.
 *  skill: trained skill · compas: trainer pattern · chords: progression
 *  pass: % accuracy needed in the compás test · quiz: index of the correct answers
 *  art: illustration shown on the lesson card
 */
export const LESSONS = [
  { id: 'malaguenas', skill: 'pulgar', compas: 'malaguenas', chords: ['Am', 'G', 'F', 'E'], pass: 55, quiz: [1, 0], art: 'theatre' },
  { id: 'sevillanas', skill: 'compas', compas: 'sevillanas', chords: ['Am', 'G', 'F', 'E', 'C', 'G7', 'A', 'E7'], pass: 55, quiz: [2, 1], art: 'malaga' },
  { id: 'solea', skill: 'pulgar', compas: 'solea', chords: ['E', 'F', 'G', 'Am', 'Fmaj7', 'C', 'Fmaj13', 'Dm/F'], pass: 60, quiz: [0, 2], art: 'abuelo' },
  { id: 'tangos', skill: 'rasgueado', compas: 'tangos', chords: ['Dm', 'C', 'Bb', 'A', 'A7b9', 'Bb(#11)'], pass: 60, quiz: [1, 1], art: 'kitchen' },
  { id: 'alegrias', skill: 'picado', compas: 'alegrias', chords: ['A', 'E7', 'D'], pass: 60, quiz: [2, 0], art: 'esmeralda' },
  { id: 'bulerias', skill: 'compas', compas: 'bulerias', chords: ['A', 'Bb', 'C', 'Dm'], pass: 65, quiz: [0, 1], art: 'hands' },
  { id: 'seguiriyas', skill: 'duende', compas: 'seguiriyas', chords: ['A', 'Bb', 'C', 'Dm'], pass: 60, quiz: [1, 2], art: 'duet' },
  { id: 'rumba', skill: 'rasgueado', compas: 'rumba', chords: ['Am', 'G', 'F', 'E'], pass: 55, quiz: [2, 0], art: 'meeting' }
]
export const lessonById = Object.fromEntries(LESSONS.map(l => [l.id, l]))
/** XP for each step of a lesson */
export const LESSON_XP = { read: 3, task: 6, quiz: 5 }

/** Map of Andalusia, coordinates on a 1000×700 SVG. city: inside the Sevilla zoom circle */
export const LOCATIONS = [
  { id: 'delta', x: 120, y: 600, icon: 'water', inset: true },
  { id: 'malaga', x: 640, y: 560, icon: 'sailing' },
  { id: 'theatre', x: 680, y: 520, icon: 'theater_comedy' },
  { id: 'road', x: 560, y: 440, icon: 'directions_bus' },
  { id: 'campo', x: 400, y: 330, icon: 'bedroom_baby' },
  { id: 'alameda', x: 818, y: 118, icon: 'nightlife', city: true },
  { id: 'jueves', x: 870, y: 160, icon: 'storefront', city: true },
  { id: 'triana', x: 752, y: 196, icon: 'cottage', city: true },
  { id: 'river', x: 812, y: 214, icon: 'water', city: true },
  { id: 'corral', x: 760, y: 266, icon: 'theaters', city: true }
]
export const ROUTES = [
  ['malaga', 'theatre'], ['malaga', 'road'], ['road', 'campo'], ['campo', 'sevilla']
]
/** centre of the city of Sevilla on the main map, and the zoom circle */
export const SEVILLA = { x: 340, y: 290, zoom: { x: 810, y: 190, r: 135 } }

export const ENDINGS = ['duende', 'promise', 'friends', 'lesson']

/** Johnny's Journal (who: 'j') and Esme's Reflections (who: 'e'); an entry opens when one of its pages is read */
export const JOURNAL = [
  { id: 'j1', who: 'j', nodes: ['start'] },
  { id: 'j2', who: 'j', nodes: ['arrive'] },
  { id: 'j3', who: 'j', nodes: ['rafa'] },
  { id: 'j4', who: 'j', nodes: ['bus'] },
  { id: 'j5', who: 'j', nodes: ['meet'] },
  { id: 'j6', who: 'j', nodes: ['abuelo'] },
  { id: 'j7', who: 'j', nodes: ['hub'] },
  { id: 'j8', who: 'j', nodes: ['stolen'] },
  { id: 'j9', who: 'j', nodes: ['seguiriya'] },
  { id: 'j10', who: 'j', nodes: ['night_before'] },
  { id: 'e1', who: 'e', nodes: ['esme_morning'] },
  { id: 'e2', who: 'e', nodes: ['rescue'] },
  { id: 'e3', who: 'e', nodes: ['first_night'] },
  { id: 'e4', who: 'e', nodes: ['kitchen'] },
  { id: 'e5', who: 'e', nodes: ['proposal'] },
  { id: 'e6', who: 'e', nodes: ['h_campo'] },
  { id: 'e7', who: 'e', nodes: ['market'] },
  { id: 'e8', who: 'e', nodes: ['curro'] },
  { id: 'e9', who: 'e', nodes: ['concert_eve'] },
  { id: 'e10', who: 'e', nodes: ['end_duende', 'end_promise', 'end_friends', 'end_lesson'] }
]
export const CHAPTERS = [1, 2, 3, 4, 5, 6, 7]

/*
  Node schema
  ───────────
  pov:   'j' (Johnny) | 'e' (Esmeralda)
  ch:    chapter number
  loc:   location id (marks it visited on the map)
  art:   ink illustration id
  fx:    effects applied when the node is entered
          { xp:{skill:n}, bond:n, money:n, item:'id', lose:'id', flag:'id'|[ids], lesson:'id', unlock:'id' }
  choices: [{ id, to, fx, req, dice }]
          req:  { skill:{compas:1}, bond:n, flag:'id', noflag:'id', item:'id', money:n, lesson:'id' (test passed) }
          dice: { skill:'compas' | who:'e', target:n, ok:'node', ko:'node', flagBonus:{flag:n}, okFx, koFx }
  hub:   { options:[{ loc, to }], min:n, exit:'node' }
  perform: concert rounds (see stores/game.js → perform)
  ending:'id'
*/
export const NODES = {
  // ── Chapter 1 · The Delta ──────────────────────────────────
  start: {
    pov: 'j', ch: 1, loc: 'delta', art: 'delta',
    choices: [
      { id: 'a', to: 'arrive', fx: { item: 'medal', bond: 0, xp: { spanish: 2 } } },
      { id: 'b', to: 'arrive', fx: { money: 150, xp: { duende: 3 } } }
    ]
  },

  // ── Chapter 2 · Málaga ─────────────────────────────────────
  arrive: {
    pov: 'j', ch: 2, loc: 'malaga', art: 'malaga',
    choices: [
      { id: 'a', to: 'theatre' },
      { id: 'b', to: 'theatre', fx: { money: -8, xp: { spanish: 3 }, flag: 'espetos' } }
    ]
  },
  theatre: {
    pov: 'j', ch: 2, loc: 'theatre', art: 'theatre',
    choices: [
      { id: 'a', dice: { skill: 'duende', target: 8, ok: 'theatre_ok', ko: 'theatre_ko' } },
      { id: 'b', to: 'theatre_ko', fx: { xp: { spanish: 2 }, flag: 'humble' } }
    ]
  },
  theatre_ok: {
    pov: 'j', ch: 2, loc: 'theatre', art: 'theatre',
    fx: { xp: { duende: 4 }, lesson: 'malaguenas', flag: 'rafa_impressed' },
    choices: [{ id: 'a', to: 'rafa' }]
  },
  theatre_ko: {
    pov: 'j', ch: 2, loc: 'theatre', art: 'theatre',
    fx: { xp: { compas: 2 }, lesson: 'malaguenas' },
    choices: [{ id: 'a', to: 'rafa' }]
  },
  rafa: {
    pov: 'j', ch: 2, loc: 'theatre', art: 'hands',
    fx: { lesson: 'sevillanas' },
    choices: [
      { id: 'a', to: 'rafa_letter', fx: { xp: { compas: 4 } } },
      { id: 'b', to: 'rafa_letter', fx: { xp: { pulgar: 4 } } },
      { id: 'c', to: 'rafa_letter', req: { lesson: 'malaguenas' }, fx: { xp: { pulgar: 3, duende: 3 }, flag: 'rafa_falseta' } }
    ]
  },
  rafa_letter: {
    pov: 'j', ch: 2, loc: 'malaga', art: 'johnny',
    fx: { item: ['letter', 'cejilla'] },
    choices: [{ id: 'a', to: 'bus' }]
  },
  bus: {
    pov: 'j', ch: 2, loc: 'road', art: 'bus',
    choices: [
      { id: 'a', to: 'esme_morning', fx: { xp: { spanish: 4 }, flag: 'warned' } },
      { id: 'b', to: 'esme_morning', fx: { xp: { picado: 4 } } }
    ]
  },

  // ── Chapter 3 · Triana ─────────────────────────────────────
  esme_morning: {
    pov: 'e', ch: 3, loc: 'river', art: 'esmeralda',
    choices: [
      { id: 'a', to: 'alley', fx: { flag: 'esme_cooked' } },
      { id: 'b', to: 'alley', fx: { flag: 'esme_search' } }
    ]
  },
  alley: {
    pov: 'j', ch: 3, loc: 'alameda', art: 'bandits',
    choices: [
      { id: 'a', dice: { skill: 'spanish', target: 8, ok: 'alley_talk', ko: 'alley_grab', flagBonus: { warned: 2 } } },
      { id: 'b', dice: { skill: 'duende', target: 9, ok: 'alley_talk', ko: 'alley_grab' } },
      { id: 'c', to: 'alley_grab', fx: { flag: 'held_guitar' } }
    ]
  },
  alley_talk: {
    pov: 'j', ch: 3, loc: 'alameda', art: 'bandits',
    fx: { xp: { spanish: 3 } },
    choices: [{ id: 'a', to: 'rescue' }]
  },
  alley_grab: {
    pov: 'j', ch: 3, loc: 'alameda', art: 'bandits',
    fx: { money: -40 },
    choices: [{ id: 'a', to: 'rescue' }]
  },
  rescue: {
    pov: 'e', ch: 3, loc: 'alameda', art: 'rescue',
    choices: [
      { id: 'a', dice: { who: 'e', target: 9, ok: 'rescue_ok', ko: 'rescue_hard' } },
      { id: 'b', to: 'rescue_ok', fx: { flag: 'zurdo_shamed', bond: 3 } }
    ]
  },
  rescue_ok: {
    pov: 'e', ch: 3, loc: 'alameda', art: 'rescue',
    fx: { bond: 4 },
    choices: [{ id: 'a', to: 'meet' }]
  },
  rescue_hard: {
    pov: 'e', ch: 3, loc: 'alameda', art: 'rescue',
    fx: { bond: 8, flag: 'esme_ankle' },
    choices: [{ id: 'a', to: 'meet' }]
  },
  meet: {
    pov: 'j', ch: 3, loc: 'river', art: 'meeting',
    fx: { bond: 5, xp: { spanish: 3 } },
    choices: [
      { id: 'a', to: 'first_night', fx: { bond: 4 } },
      { id: 'b', to: 'first_night', req: { item: 'letter' }, fx: { flag: 'letter_shown', lose: 'letter' } }
    ]
  },
  first_night: {
    pov: 'e', ch: 3, loc: 'triana', art: 'brandy',
    fx: { lesson: 'solea' },
    choices: [
      { id: 'a', to: 'abuelo', fx: { bond: 8, xp: { duende: 3 } } },
      { id: 'b', to: 'abuelo', fx: { bond: 3, xp: { compas: 4 }, flag: 'esme_danced' } }
    ]
  },

  // ── Chapter 4 · Lessons in Triana ──────────────────────────
  abuelo: {
    pov: 'j', ch: 4, loc: 'triana', art: 'abuelo',
    choices: [
      { id: 'a', to: 'kitchen', fx: { xp: { pulgar: 5 } } },
      { id: 'b', to: 'kitchen', fx: { bond: 6, flag: 'heard_parents' } },
      { id: 'c', to: 'kitchen', req: { skill: { pulgar: 1 } }, dice: { skill: 'pulgar', target: 9, ok: 'abuelo_ok', ko: 'kitchen' } }
    ]
  },
  abuelo_ok: {
    pov: 'j', ch: 4, loc: 'triana', art: 'hands',
    fx: { xp: { pulgar: 8 } },
    choices: [{ id: 'a', to: 'kitchen' }]
  },
  kitchen: {
    pov: 'e', ch: 4, loc: 'triana', art: 'kitchen',
    fx: { lesson: 'tangos' },
    choices: [
      { id: 'a', to: 'proposal', fx: { unlock: 'palmas', xp: { compas: 3 } } },
      { id: 'b', to: 'proposal', fx: { bond: 8, flag: 'embarazada', xp: { spanish: 2 } } }
    ]
  },
  proposal: {
    pov: 'e', ch: 4, loc: 'triana', art: 'brandy',
    choices: [
      { id: 'a', to: 'partners', fx: { bond: 5 } },
      { id: 'b', dice: { skill: 'compas', target: 8, ok: 'audition_ok', ko: 'audition_ko' } }
    ]
  },
  audition_ok: {
    pov: 'e', ch: 4, loc: 'triana', art: 'guitar',
    fx: { bond: 6, xp: { compas: 3 }, flag: 'passed_audition' },
    choices: [{ id: 'a', to: 'partners' }]
  },
  audition_ko: {
    pov: 'e', ch: 4, loc: 'triana', art: 'guitar',
    fx: { bond: 3, xp: { duende: 3 } },
    choices: [{ id: 'a', to: 'partners' }]
  },
  partners: {
    pov: 'j', ch: 4, loc: 'triana', art: 'duet',
    fx: { lesson: 'alegrias', item: 'carnation' },
    choices: [{ id: 'a', to: 'hub' }]
  },

  // ── Chapter 5 · Three weeks (map hub) ──────────────────────
  hub: {
    pov: 'j', ch: 5, loc: 'triana', art: 'bridge',
    hub: {
      options: [
        { loc: 'river', to: 'h_river' },
        { loc: 'triana', to: 'h_bulerias' },
        { loc: 'campo', to: 'h_campo' },
        { loc: 'corral', to: 'h_corral' },
        { loc: 'alameda', to: 'h_rumba' }
      ],
      min: 3,
      exit: 'stolen'
    }
  },
  h_river: {
    pov: 'j', ch: 5, loc: 'river', art: 'bridge',
    choices: [
      { id: 'a', to: 'hub', fx: { money: 25, xp: { picado: 3, duende: 2 }, flag: 'busked' } },
      { id: 'b', to: 'hub', fx: { xp: { picado: 6 } } }
    ]
  },
  h_bulerias: {
    pov: 'j', ch: 5, loc: 'triana', art: 'abuelo',
    fx: { lesson: 'bulerias' },
    choices: [
      { id: 'a', dice: { skill: 'compas', target: 9, ok: 'h_bulerias_ok', ko: 'hub' } },
      { id: 'b', to: 'hub', fx: { xp: { compas: 4 } } }
    ]
  },
  h_bulerias_ok: {
    pov: 'j', ch: 5, loc: 'triana', art: 'hands',
    fx: { xp: { compas: 6 }, bond: 3, flag: 'bulerias_clap' },
    choices: [{ id: 'a', to: 'hub' }]
  },
  h_campo: {
    pov: 'e', ch: 5, loc: 'campo', art: 'ride',
    choices: [
      { id: 'a', to: 'hub', req: { bond: 30 }, fx: { bond: 12, flag: 'kissed' } },
      { id: 'b', to: 'hub', fx: { bond: 6, xp: { spanish: 3 } } },
      { id: 'c', to: 'hub', fx: { bond: 4, xp: { duende: 3 }, flag: 'gallop' } }
    ]
  },
  h_corral: {
    pov: 'j', ch: 5, loc: 'corral', art: 'concert',
    fx: { flag: 'saw_poster' },
    choices: [
      { id: 'a', to: 'hub', fx: { xp: { duende: 3 } } },
      { id: 'b', to: 'hub', req: { money: 50 }, fx: { money: -50, item: 'fan', bond: 5 } }
    ]
  },
  h_rumba: {
    pov: 'e', ch: 5, loc: 'alameda', art: 'brandy',
    fx: { lesson: 'rumba' },
    choices: [
      { id: 'a', to: 'hub', fx: { xp: { rasgueado: 5 }, bond: 4 } },
      { id: 'b', to: 'hub', fx: { bond: 7, flag: 'danced_rumba' } }
    ]
  },

  // ── Chapter 6 · The stolen guitar ─────────────────────────
  stolen: {
    pov: 'j', ch: 6, loc: 'triana', art: 'guitar',
    fx: { lose: 'guitar' },
    choices: [
      { id: 'a', to: 'market', fx: { bond: 4 } },
      { id: 'b', dice: { skill: 'spanish', target: 9, ok: 'market', ko: 'market', okFx: { flag: 'found_trail' } }, fx: { flag: 'searched_alone', xp: { spanish: 3 } } }
    ]
  },
  market: {
    pov: 'e', ch: 6, loc: 'jueves', art: 'rescue',
    choices: [
      { id: 'a', dice: { who: 'e', target: 9, ok: 'guitar_back', ko: 'guitar_lost', flagBonus: { found_trail: 3 } } },
      { id: 'b', to: 'guitar_back', req: { money: 100 }, fx: { money: -100 } },
      { id: 'c', to: 'guitar_back', req: { flag: 'zurdo_shamed' }, fx: { bond: 3 } }
    ]
  },
  guitar_back: {
    pov: 'j', ch: 6, loc: 'jueves', art: 'meeting',
    fx: { item: 'guitar', bond: 10 },
    choices: [{ id: 'a', to: 'seguiriya' }]
  },
  guitar_lost: {
    pov: 'e', ch: 6, loc: 'triana', art: 'abuelo',
    fx: { item: 'fatherguitar', bond: 10, xp: { duende: 6 } },
    choices: [{ id: 'a', to: 'seguiriya' }]
  },
  seguiriya: {
    pov: 'j', ch: 6, loc: 'triana', art: 'duet',
    fx: { lesson: 'seguiriyas' },
    choices: [
      { id: 'a', to: 'curro', fx: { xp: { duende: 6 } } },
      { id: 'b', to: 'curro', fx: { bond: 8, xp: { spanish: 2 } } }
    ]
  },
  curro: {
    pov: 'e', ch: 6, loc: 'triana', art: 'esmeralda',
    choices: [
      { id: 'a', to: 'night_before', req: { bond: 45 }, fx: { bond: 10, flag: 'chose_johnny' } },
      { id: 'b', dice: { skill: 'compas', target: 10, ok: 'duel_win', ko: 'duel_lose' } },
      { id: 'c', to: 'night_before', fx: { flag: 'two_guitars', xp: { duende: 4, compas: 3 }, bond: 4 } }
    ]
  },
  duel_win: {
    pov: 'j', ch: 6, loc: 'triana', art: 'hands',
    fx: { xp: { compas: 6, duende: 3 }, bond: 6, flag: 'won_duel' },
    choices: [{ id: 'a', to: 'night_before' }]
  },
  duel_lose: {
    pov: 'j', ch: 6, loc: 'triana', art: 'guitar',
    fx: { xp: { compas: 4, duende: 5 }, bond: 3, flag: 'two_guitars' },
    choices: [{ id: 'a', to: 'night_before' }]
  },

  // ── Chapter 7 · The concert ────────────────────────────────
  night_before: {
    pov: 'j', ch: 7, loc: 'river', art: 'bridge',
    choices: [
      { id: 'a', to: 'concert_eve', fx: { bond: 10, flag: 'confessed' } },
      { id: 'b', to: 'concert_eve', req: { item: 'medal' }, fx: { bond: 12, lose: 'medal', flag: 'gave_medal' } },
      { id: 'c', to: 'concert_eve', req: { skill: { duende: 2 } }, fx: { unlock: 'bluesbulerias', bond: 6 } }
    ]
  },
  concert_eve: {
    pov: 'e', ch: 7, loc: 'corral', art: 'esmeralda',
    choices: [{ id: 'a', to: 'concert' }]
  },
  concert: {
    pov: 'j', ch: 7, loc: 'corral', art: 'concert',
    perform: {
      rounds: [
        { style: 'solea', skill: 'pulgar', target: 8 },
        { style: 'alegrias', skill: 'picado', target: 8 },
        { style: 'bulerias', skill: 'compas', target: 9 }
      ],
      routes: [
        { min: 3, bond: 70, to: 'end_duende' },
        { min: 2, bond: 55, to: 'end_promise' },
        { min: 2, to: 'end_friends' },
        { min: 0, to: 'end_lesson' }
      ]
    }
  },
  end_duende: { pov: 'e', ch: 7, loc: 'corral', art: 'duet', ending: 'duende' },
  end_promise: { pov: 'j', ch: 7, loc: 'delta', art: 'delta', ending: 'promise' },
  end_friends: { pov: 'e', ch: 7, loc: 'river', art: 'bridge', ending: 'friends' },
  end_lesson: { pov: 'j', ch: 7, loc: 'triana', art: 'kitchen', ending: 'lesson' }
}
