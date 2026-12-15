// Ink & wash illustrations. Each returns the inner markup of an 800×500 SVG.
import { C, INK, W, Wc, S, L, F, H, G, A, wave, paper, finish, guitar, seatedGuitarist, dancer, stander, horse, carnation, limb, hand, hatch, strands } from './parts.js'

const VW = 800
const VH = 500
const frame = (inner, tint) => paper(VW, VH, tint) + inner + finish(VW, VH)

// ── reusable scenery ──────────────────────────────────────────
function sea (y, col = C.sky) {
  let s = W(`M0,${y} H800 V500 H0 Z`, col, 0.6)
  for (let i = 0; i < 7; i++) s += A('ia-wave', G(L(wave(20 + i * 37 % 120, 760 - (i * 53) % 140, y + 14 + i * 16, 2.5, 18), 1, 'opacity=".55"')), -i * 0.9)
  return s
}
function palm (x, y, h = 160, lean = 20) {
  const top = [x + lean, y - h]
  let s = L(`M${x},${y} C${x + lean * 0.2},${y - h * 0.4} ${x + lean * 0.7},${y - h * 0.8} ${top[0]},${top[1]}`, 3)
  for (let i = 0; i < 6; i++) s += L(`M${x + lean * (0.2 + i * 0.13)},${y - h * (0.15 + i * 0.14)} l8,-2`, 1)
  const fr = [[-70, 30], [-50, -10], [-10, -30], [40, -24], [70, 20], [20, 40], [-30, 46]]
  for (const [dx, dy] of fr) {
    s += L(`M${top[0]},${top[1]} q${dx / 2},${dy / 2 - 30} ${dx},${dy}`, 2)
    for (let k = 1; k < 6; k++) s += L(`M${top[0] + dx * k / 6},${top[1] + (dy * k / 6) - 14 * Math.sin(k / 6 * 3.1)} l${dy > 0 ? 3 : -3},8`, 0.9)
  }
  return G(s)
}
function olive (x, y, r = 22) {
  // irregular silvery canopy made of lumps, gnarled trunk, cast shadow
  let d = ''
  const n = 7
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI
    const rr = r * (0.82 + ((i * 37) % 7) / 20)
    const px = x + Math.cos(a) * r * 1.15
    const py = y - r * 0.35 + Math.sin(a) * rr
    d += (i ? ' Q' + (x + Math.cos(a - 0.2) * r * 1.35).toFixed(1) + ',' + (y - r * 0.35 + Math.sin(a - 0.2) * rr * 1.25).toFixed(1) + ' ' : 'M') + px.toFixed(1) + ',' + py.toFixed(1)
  }
  d += ` C${x + r},${y + r * 0.2} ${x - r},${y + r * 0.2} ${(x - r * 1.15).toFixed(1)},${(y - r * 0.35).toFixed(1)} Z`
  return S(`M${x - r * 1.2},${y + r * 0.75} C${x - r * 0.6},${y + r * 0.45} ${x + r},${y + r * 0.45} ${x + r * 1.6},${y + r * 0.8} C${x + r},${y + r * 1.05} ${x - r * 0.4},${y + r * 1.05} ${x - r * 1.2},${y + r * 0.75} Z`, 0.3) +
    limb([[x - 1, y + r * 0.8, r * 0.13], [x + r * 0.12, y + r * 0.35, r * 0.11], [x - r * 0.05, y - r * 0.05, r * 0.09]], C.brown, { w: 1.2, shade: false }) +
    W(d, C.green, 0.62) + S(`M${x - r},${y - r * 0.2} C${x - r * 0.3},${y + r * 0.15} ${x + r * 0.5},${y + r * 0.15} ${x + r * 1.1},${y - r * 0.3} C${x + r * 0.6},${y - r * 0.05} ${x - r * 0.3},${y} ${x - r},${y - r * 0.2} Z`, 0.3) +
    G(L(d, 1.1) + L(`M${x - r * 0.5},${y - r * 0.7} l3,-2 M${x + r * 0.2},${y - r * 0.9} l3,-2 M${x + r * 0.6},${y - r * 0.4} l3,-2 M${x - r * 0.2},${y - r * 0.3} l3,-2`, 0.9))
}
function lemonTree (x, y) {
  let s = W(`M${x - 90},${y - 120} C${x - 110},${y - 210} ${x + 100},${y - 230} ${x + 90},${y - 120} C${x + 60},${y - 90} ${x - 60},${y - 90} ${x - 90},${y - 120} Z`, C.green, 0.55)
  for (const [dx, dy] of [[-40, -150], [10, -180], [50, -140], [-10, -120], [30, -110]]) s += Wc(x + dx, y + dy, 7, C.butter, 0.95)
  s += G(L(`M${x},${y} C${x - 4},${y - 40} ${x + 6},${y - 80} ${x},${y - 110} M${x},${y - 100} l-30,-30 M${x + 2},${y - 90} l34,-26`, 3) + L(`M${x - 90},${y - 120} C${x - 110},${y - 210} ${x + 100},${y - 230} ${x + 90},${y - 120}`, 1.2, 'stroke-dasharray="5 4"'))
  return s
}
function pot (x, y, flower = C.red) {
  return W(`M${x - 16},${y - 30} h32 l-5,30 h-22 z`, C.peach, 0.85) + Wc(x - 8, y - 40, 8, flower, 0.9) + Wc(x + 7, y - 44, 7, flower, 0.9) + Wc(x, y - 52, 6, C.rose, 0.9) +
    G(L(`M${x - 16},${y - 30} h32 l-5,30 h-22 z`, 1.8) + L(`M${x - 18},${y - 30} h36`, 2.4) + L(`M${x - 8},${y - 32} l0,-8 M${x + 6},${y - 32} l1,-10`, 1.2))
}
function tiles (y, h = 60, col = C.sky) {
  let s = W(`M0,${y} H800 V${y + h} H0 Z`, '#fff', 0.4)
  for (let x = 0; x < 800; x += 40) {
    s += W(`M${x + 20},${y + 6} l14,14 l-14,14 l-14,-14 z`, col, 0.7)
    if (h > 50) s += W(`M${x + 20},${y + h - 6} l10,-10 l-10,-10 l-10,10 z`, C.butter, 0.7)
  }
  let lines = L(`M0,${y} H800 M0,${y + h} H800`, 1.4)
  for (let x = 0; x <= 800; x += 40) lines += L(`M${x},${y} v${h}`, 0.8)
  return s + G(lines)
}
function moon (x, y, r = 30) {
  return Wc(x, y, r + 18, C.butter, 0.35) + Wc(x, y, r, C.butter, 0.95) + G(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.4"/>`)
}
function stars (pts) {
  return pts.map(([x, y], i) => A('ia-tw', G(L(`M${x - 4},${y} h8 M${x},${y - 4} v8`, 1)), -i * 0.8)).join('')
}
function notes (x, y) {
  return A('ia-float', G(L(`M${x},${y} v-26 l12,-4 v24`, 1.6) + `<ellipse cx="${x - 4}" cy="${y}" rx="5" ry="3.6" fill="${INK}"/><ellipse cx="${x + 8}" cy="${y - 6}" rx="5" ry="3.6" fill="${INK}"/>` +
    L(`M${x + 30},${y - 30} v-20 l8,6`, 1.4) + `<ellipse cx="${x + 26}" cy="${y - 30}" rx="4.5" ry="3.2" fill="${INK}"/>`), -((x + y) % 7))
}

// ── Johnny (bust portrait, 3/4 facing left; light from the left) ──
function johnnyBust (tr) {
  const faceD = 'M402,112 C388,128 380,150 379,176 C378,204 384,230 398,250 C408,264 422,274 438,276 C452,277 464,270 474,258 C484,244 490,224 492,204 L494,180 C494,146 478,118 452,108 C434,102 414,104 402,112 Z'
  let s = ''
  // shirt & shoulders
  const shirt = 'M290,500 C300,420 344,350 408,326 L440,390 L486,318 C560,330 618,388 648,500 Z'
  s += W(shirt, C.sky, 0.75)
  s += hatch('M520,336 C584,360 626,424 648,500 L560,500 C552,440 540,380 520,336 Z', 50, 4.2, 0.8, 0.55)
  s += hatch('M408,326 L440,390 L430,500 L380,500 C392,430 400,370 408,326 Z', -35, 5, 0.7, 0.3)
  // neck
  const neck = 'M412,258 C416,286 414,306 408,326 L440,390 L486,318 C476,300 472,280 474,256 C460,272 440,280 412,258 Z'
  s += W(neck, C.skin, 0.85) + hatch('M412,262 C430,282 456,282 474,258 C472,280 476,300 486,318 L470,334 C450,310 430,296 414,290 Z', 30, 3.2, 0.8, 0.65)
  // face
  s += W(faceD, C.skin, 0.85)
  s += hatch('M468,130 C486,150 494,180 492,206 C490,230 482,250 470,262 C478,236 480,206 476,176 C474,156 472,142 468,130 Z', 60, 3.4, 0.8, 0.6)
  s += hatch('M424,214 C430,226 436,232 446,230 C442,236 432,238 424,232 Z', 20, 2.6, 0.7, 0.6) // under the nose
  s += hatch('M410,262 C424,272 440,276 456,272 C448,280 428,282 414,274 Z', 10, 2.6, 0.7, 0.55) // under the chin
  s += W('M386,206 C392,226 404,240 420,248', C.rose, 0.25)
  // stubble
  s += H('M386,226 C394,250 410,266 430,272 C446,276 462,270 474,256 C480,244 484,232 486,220 C478,240 462,252 446,256 C440,250 424,250 416,254 C402,248 392,238 386,226 Z', 'dots', 0.65)
  // hair: dark mass + strands
  const hair = 'M384,160 C374,118 396,82 438,74 C476,68 506,90 508,126 C510,150 502,174 494,188 C492,166 486,148 474,138 C474,150 466,156 456,150 C446,138 432,132 418,132 C410,146 396,154 384,160 Z'
  s += F(hair, 0.86)
  s += strands([[390, 150], [400, 112], [430, 86], [470, 84], [498, 106], [500, 146]], 26, 10, 1, 7, 0.9)
  s += strands([[410, 134], [420, 104], [446, 92]], 10, 8, 1.1, 11, 0.9)
  s += F('M392,132 C394,116 404,110 412,114 C406,124 404,136 406,150 C398,146 394,140 392,132 Z M420,122 C432,108 448,108 454,120 C444,120 436,126 432,140 C428,132 424,128 420,122 Z M502,124 C512,128 516,142 508,154 C506,144 502,138 496,136 Z', 0.9)
  s += G(L('M398,88 C384,96 380,108 382,118 M430,72 c-8,-8 -18,-8 -24,-2 M488,82 c10,-4 20,0 24,10', 1.3))
  s += G(
    L('M402,112 C388,128 380,150 379,176 C378,204 384,230 398,250 C408,264 422,274 438,276 C452,277 464,270 474,258 C484,244 490,224 492,204', 2.2) +
    // ear
    L('M492,182 C504,174 512,190 508,208 C505,222 496,228 488,224', 1.8) + L('M496,190 c5,4 6,12 2,18 M498,200 c-3,2 -3,5 -1,7', 1.1) +
    // brows
    F('M386,170 C394,162 408,160 420,164 L419,168 C408,166 396,168 388,174 Z M436,164 C448,156 464,156 474,164 L472,168 C462,163 448,164 438,169 Z', 0.92) +
    // eyes: lids, iris, highlight, crease
    L('M390,186 C396,179 408,178 418,184', 1.7) + L('M391,187 C398,191 409,191 417,186', 1) + `<circle cx="405" cy="185" r="4.6" fill="${INK}"/><circle cx="403.5" cy="183.6" r="1.3" fill="#fff"/>` + L('M391,180 C398,174 410,174 418,178', 0.9, 'opacity=".7"') +
    L('M436,182 C444,175 458,175 466,182', 1.7) + L('M437,183 C445,188 456,188 465,183', 1) + `<circle cx="451" cy="181.5" r="4.6" fill="${INK}"/><circle cx="449.5" cy="180" r="1.3" fill="#fff"/>` + L('M437,176 C446,170 458,170 467,176', 0.9, 'opacity=".7"') +
    // nose: bridge, tip, nostril wing
    L('M426,188 C426,200 422,212 418,220', 1.3, 'opacity=".75"') + L('M414,224 C418,230 428,232 436,228 C440,226 442,222 440,218', 1.6) + L('M440,218 c4,2 6,6 4,10', 1.2) + L('M422,226 c2,-2 6,-2 7,1', 1.1) +
    // mouth: upper lip, line, lower lip shadow, philtrum
    L('M406,246 C414,243 422,244 428,246 C434,244 442,243 450,246', 1.4) + L('M406,247 C418,251 438,251 450,246', 1.9) + L('M416,258 C424,260 434,260 440,257', 1.2) + L('M428,234 v8', 0.9, 'opacity=".6"') +
    // jaw muscle and cheekbone hints
    L('M388,210 C394,222 402,228 410,232', 0.9, 'opacity=".5"') +
    // collar
    L('M408,326 L440,390 L486,318 M408,326 L392,356 L426,366 M486,318 L506,346 L468,362', 2) +
    L('M290,500 C300,420 344,350 408,326 M486,318 C560,330 618,388 648,500', 2.4) +
    L('M440,390 L438,500 M430,416 h6 M430,456 h6', 1.4) + L('M520,400 c-10,30 -12,60 -8,100 M340,430 c14,-20 30,-34 46,-40', 1, 'opacity=".6"')
  )
  // guitar neck over the shoulder (he carries it on his back)
  s += guitar('translate(612,520) rotate(-28) scale(.82)', C.ochre, { crack: true })
  return `<g transform="${tr}">${s}</g>`
}

// ── Esmeralda (bust portrait, 3/4 facing right; light from the left) ──
function esmeraldaBust (tr, o = {}) {
  const faceD = 'M346,124 C336,142 332,166 334,192 C336,220 346,244 362,260 C374,270 386,274 398,272 C410,268 418,258 424,244 C430,228 432,210 432,192 C432,160 422,132 402,118 C384,108 360,110 346,124 Z'
  let s = ''
  // hair behind (long, wavy, falls over the left shoulder)
  const hairBack = 'M372,90 C330,92 306,128 304,174 C302,226 290,276 276,324 C262,384 256,444 266,500 L372,500 C350,450 344,400 350,350 C354,310 342,280 336,250 C328,214 328,170 340,142 C352,118 372,106 398,106 Z'
  s += F(hairBack, 0.88)
  s += strands([[340, 120], [316, 170], [308, 230], [296, 300], [284, 380], [282, 460], [292, 500]], 34, [14, 22, 26, 30, 32, 34, 30], 1, 5, 0.8)
  // shawl (mantón) with embroidered flowers and fringe
  const shawl = 'M246,500 C258,424 298,356 350,326 C374,336 400,338 424,330 C472,344 522,384 566,500 Z'
  s += W(shawl, C.rose, 0.8)
  for (const [x, y] of [[296, 432], [352, 384], [476, 402], [526, 466], [414, 466]]) s += Wc(x, y, 13, C.red, 0.7) + Wc(x + 14, y + 10, 7, C.mint, 0.8) + G(`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${INK}" stroke-width=".9" stroke-dasharray="2 2"/>`)
  s += hatch('M480,360 C520,390 548,440 566,500 L500,500 C494,450 486,400 470,364 Z', 55, 4.5, 0.7, 0.4)
  // neck & chest
  const neck = 'M356,254 C360,282 358,306 350,326 C374,336 400,338 424,330 C414,306 410,282 414,250 C402,268 378,272 356,254 Z'
  s += W(neck, C.skin, 0.85) + hatch('M358,262 C374,276 400,276 414,256 C412,280 414,302 424,330 C410,316 396,300 386,290 C372,284 362,276 358,262 Z', 35, 3.2, 0.8, 0.55)
  // face
  s += W(faceD, C.skin, 0.88)
  s += hatch('M412,124 C428,140 434,170 432,198 C430,226 422,248 408,262 C418,236 420,206 418,180 C416,156 414,138 412,124 Z', 120, 3.4, 0.75, 0.5)
  s += Wc(358, 222, 15, C.rose, 0.5) + Wc(418, 218, 9, C.rose, 0.4)
  s += hatch('M396,226 C398,232 404,236 412,234 C408,240 398,240 394,234 Z', 160, 2.6, 0.7, 0.55)
  s += hatch('M376,256 C386,262 398,262 406,256 C400,264 388,266 378,262 Z', 170, 2.6, 0.7, 0.5)
  // hair in front: centre part, waves framing the face, far side
  const hairTop = 'M334,184 C326,132 356,96 398,94 C432,94 456,114 458,144 C446,128 428,118 410,116 C392,116 374,122 360,136 C346,150 338,166 334,184 Z'
  s += F(hairTop, 0.92)
  s += strands([[398, 98], [370, 106], [348, 130], [338, 160], [334, 190]], 16, 7, 1, 9, 0.85)
  s += strands([[402, 98], [430, 104], [450, 124], [456, 150]], 12, 6, 1, 13, 0.85)
  const hairFar = 'M432,132 C450,146 456,174 452,206 C448,238 446,262 456,292 C462,308 470,318 478,328 C450,324 434,300 430,272 C428,248 434,222 436,194 C438,168 436,148 432,132 Z'
  s += F(hairFar, 0.9) + strands([[440, 140], [452, 190], [448, 240], [462, 300], [478, 326]], 12, [5, 7, 8, 8, 5], 1, 21, 0.8)
  // lips
  s += W('M378,240 C384,236 390,236 394,239 C398,236 404,236 410,240 C404,250 386,252 378,240 Z', C.red, 0.85)
  s += G(
    L('M346,124 C336,142 332,166 334,192 C336,220 346,244 362,260 C374,270 386,274 398,272 C410,268 418,258 424,244 C430,228 432,210 432,192', 2.1) +
    // brows (thick, arched)
    F('M350,170 C358,160 374,156 388,162 L387,166 C374,162 362,166 352,174 Z M404,162 C412,156 424,156 430,164 L428,167 C422,162 414,162 406,166 Z', 0.95) +
    // near eye: liner wing, iris, lashes, crease
    L('M352,188 C360,180 374,179 384,186 l6,-4', 2.2) + L('M353,189 C361,194 374,194 383,188', 1) + `<circle cx="368" cy="186.5" r="5" fill="${INK}"/><circle cx="366.3" cy="185" r="1.4" fill="#fff"/>` +
    L('M354,182 C362,174 376,174 386,180', 0.9, 'opacity=".7"') + L('M356,184 l-3,-4 M361,181 l-2,-5 M367,180 l-1,-5 M373,180 l0,-5', 0.9) +
    // far eye (foreshortened)
    L('M402,185 C407,180 416,180 422,185 l5,-3', 2) + L('M403,186 C408,189 416,189 421,186', 0.9) + `<circle cx="413" cy="184.5" r="4.2" fill="${INK}"/><circle cx="411.8" cy="183.2" r="1.2" fill="#fff"/>` +
    // nose (pointing right): bridge, tip, nostril
    L('M398,190 C402,204 408,214 414,222', 1.2, 'opacity=".7"') + L('M414,222 C418,228 414,234 406,234 C400,234 396,232 392,230', 1.6) + L('M396,226 c2,3 6,4 8,2', 1.1) +
    // mouth
    L('M378,240 C384,236 390,236 394,239 C398,236 404,236 410,240', 1.5) + L('M378,241 C388,246 402,246 410,240', 1.7) + L('M384,252 C392,255 400,254 405,250', 1.1) + L('M394,231 v6', 0.9, 'opacity=".6"') +
    // shawl outline & fringe
    L(shawl, 2.4) + L('M350,326 C368,352 398,356 424,330', 1.6) +
    Array.from({ length: 19 }, (_, i) => L(`M${258 + i * 16},${474 - Math.sin(i / 3) * 6} l${-2 + (i % 3)},30`, 1)).join('')
  )
  // hoop earring under the hair
  s += G(`<circle cx="340" cy="250" r="16" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="340" cy="250" r="16" fill="none" stroke="${C.ochre}" stroke-width="1.2"/>`)
  // carnations in the hair
  s += carnation(452, 128, 16) + carnation(430, 106, 10)
  if (o.cigarette) {
    s += limb([[506, 500, 22], [500, 420, 18], [488, 350, 14]], C.skin, { w: 2 })
    s += hand(488, 344, -100, 1.3, { n: 4, spread: 10, len: 15 })
    s += G(L('M472,314 l46,-30', 5) + L('M472,314 l46,-30', 3, 'stroke="#fff"') + L('M518,284 l7,-4.5', 5, `stroke="${C.red}"`))
    s += A('ia-rise', G(L('M526,274 C518,252 538,238 528,216 C520,198 538,184 532,162 C528,148 536,138 542,126', 1.3, 'opacity=".5"'))) + A('ia-rise', G(L('M532,278 C544,258 534,244 546,226 C554,214 548,202 554,190', 1, 'opacity=".38"')), -3.5)
  }
  return `<g transform="${tr}">${s}</g>`
}

// ── the scenes ─────────────────────────────────────────────────
import { face } from './parts.js'
export const ILLUSTRATIONS = {
  delta () {
    let s = W('M0,0 H800 V300 H0 Z', C.lav, 0.55) + W('M0,180 H800 V300 H0 Z', C.peach, 0.45)
    s += moon(640, 90, 32)
    s += W('M0,300 H800 V360 H0 Z', C.mint, 0.6)
    s += W('M0,330 C200,320 500,334 800,326 V380 H0 Z', C.sky, 0.65)
    s += G(L(wave(60, 760, 350, 2, 22), 1, 'opacity=".6"') + L(wave(100, 700, 364, 2, 26), 1, 'opacity=".5"'))
    // cypress trees with moss
    for (const [x, h] of [[90, 170], [170, 130], [700, 150], [760, 190]]) {
      s += W(`M${x - 30},${300} C${x - 34},${300 - h * 0.6} ${x - 10},${300 - h} ${x},${300 - h} C${x + 12},${300 - h} ${x + 34},${300 - h * 0.6} ${x + 30},${300} Z`, C.green, 0.5)
      s += G(L(`M${x},300 L${x},${300 - h}`, 2.4) + L(`M${x - 22},${300 - h * 0.5} q6,24 2,40 M${x + 16},${300 - h * 0.6} q4,24 -2,46 M${x - 8},${300 - h * 0.75} q4,18 0,30`, 1.1))
    }
    // porch
    s += W('M0,380 H800 V500 H0 Z', C.sand, 0.8)
    s += H('M0,380 H800 V500 H0 Z', 'h1', 0.25)
    let porch = L('M0,380 H800', 2.4)
    for (let x = 20; x < 800; x += 46) porch += L(`M${x},380 V300`, 2) + L(`M${x + 23},380 V310`, 1)
    porch += L('M0,300 H800 M0,310 H800', 2) + L('M0,420 H800 M0,460 H800', 1, 'opacity=".5"')
    s += G(porch)
    // rocking chair
    s += W('M280,350 h90 v-120 h-80 z', C.brown, 0.45)
    s += G(L('M280,430 C300,446 360,446 380,430 M290,430 L290,350 L372,350 L372,430 M290,350 L294,230 M368,350 L364,230 M294,230 h70 M300,260 h60 M300,290 h60 M280,350 h100', 2.6))
    // guitar leaning against the chair
    s += guitar('translate(470,372) rotate(-12) scale(.58)', C.ochre, { crack: true })
    // record player & glass of iced tea
    s += W('M560,420 h100 v40 h-100 z', C.rose, 0.6) + G(L('M560,420 h100 v40 h-100 z', 2) + `<ellipse cx="610" cy="420" rx="40" ry="8" fill="${INK}"/>` + L('M640,412 l20,-14', 2))
    s += G(L('M700,430 l6,40 h18 l6,-40 z', 1.8)) + W('M702,440 h26 l-4,28 h-18 z', C.ochre, 0.7)
    // fireflies
    ;[[220, 260], [460, 240], [540, 280], [610, 210], [380, 200], [140, 330]].forEach(([x, y], i) => { s += A('ia-fly', Wc(x, y, 6, C.butter, 0.9), -i * 1.3) })
    return frame(s)
  },

  johnny () {
    let s = W('M0,0 H800 V320 H0 Z', C.sky, 0.45) + Wc(160, 120, 70, C.butter, 0.6)
    s += sea(300, C.sky)
    s += G(L('M0,300 H800', 1.4))
    s += G(L('M620,300 l40,-30 l40,30 M650,280 l10,-60 l10,60', 1.4)) // sailboat
    s += johnnyBust('')
    return frame(s)
  },

  malaga () {
    let s = W('M0,0 H800 V290 H0 Z', C.butter, 0.45) + Wc(600, 110, 60, C.peach, 0.75)
    // Gibralfaro hill and cathedral with one tower
    s += W('M0,240 C80,170 180,150 260,190 C300,210 330,230 360,240 Z', C.green, 0.45)
    s += G(L('M0,240 C80,170 180,150 260,190 C300,210 330,230 360,240', 1.6) + L('M120,176 h40 v-16 h-40 z M126,160 v-8 h8 v8 M146,160 v-8 h8 v8', 1.4))
    s += W('M380,250 v-90 h40 v-20 h30 v20 h20 v90 Z', C.sand, 0.8)
    s += G(L('M380,250 v-90 h40 v-20 h30 v20 h20 v90 M420,140 v-30 h30 v30 M430,110 c0,-14 10,-14 10,0 M392,200 c0,-14 14,-14 14,0 v20 h-14 z M436,200 c0,-14 14,-14 14,0 v20 h-14 z', 1.6))
    // lighthouse (La Farola)
    s += W('M690,270 l8,-110 h16 l8,110 z', '#fff', 0.9) + G(L('M690,270 l8,-110 h16 l8,110 z M696,160 h20 v-14 h-20 z M700,146 l6,-10 l6,10', 1.8)) + Wc(706, 152, 12, C.butter, 0.8)
    s += sea(270, C.sky)
    s += G(L('M0,270 H800', 1.6))
    // beach & espeto boat with smoke
    s += W('M0,400 C200,380 520,392 800,370 V500 H0 Z', C.sand, 0.85)
    s += W('M230,420 C260,450 380,452 420,420 Z', C.sky, 0.8) + G(L('M220,416 C256,452 384,454 430,416 Z', 2.2) + L('M250,420 h160', 1))
    s += Wc(320, 400, 20, C.ochre, 0.7)
    s += G(L('M300,410 l-10,-40 M312,410 l-6,-44 M326,410 l2,-46 M338,410 l8,-42', 1.8) + Array.from({ length: 4 }, (_, i) => `<ellipse cx="${292 + i * 14}" cy="${376 - i}" rx="3" ry="7" fill="${C.brown}" stroke="${INK}" stroke-width="1"/>`).join(''))
    s += A('ia-rise', G(L('M316,360 C300,330 330,310 310,280 C296,260 320,240 306,214', 1.4, 'opacity=".5"'))) + A('ia-rise', G(L('M334,362 C352,336 332,316 348,290', 1.2, 'opacity=".4"')), -3)
    s += palm(110, 420, 200, 30) + palm(600, 410, 170, -24)
    // jasmine biznaga
    s += G(L('M720,470 L720,410', 2)) + Wc(720, 398, 18, '#fff', 0.95) + G(Array.from({ length: 8 }, (_, i) => `<circle cx="${720 + 12 * Math.cos(i)}" cy="${398 + 12 * Math.sin(i)}" r="3" fill="none" stroke="${INK}" stroke-width=".9"/>`).join(''))
    return frame(s)
  },

  theatre () {
    let s = W('M0,0 H800 V500 H0 Z', C.lav, 0.35)
    // curtains
    s += W('M0,0 H120 C100,140 130,300 90,500 H0 Z', C.red, 0.7) + W('M800,0 H680 C700,140 670,300 710,500 H800 Z', C.red, 0.7)
    s += G(L('M30,0 C40,160 20,320 40,500 M70,0 C80,160 60,320 70,500 M770,0 C760,160 780,320 760,500 M730,0 C720,160 740,320 730,500', 1.4) + L('M0,30 H800', 2) + L(wave(0, 800, 40, 8, 40), 1.6))
    // spotlight cone
    s += `<path d="M300,0 L180,430 L620,430 L500,0 Z" fill="${C.butter}" opacity=".35" filter="url(#__soft)"/>`
    // wooden floor in perspective
    s += W('M0,400 H800 V500 H0 Z', C.ochre, 0.55)
    let floor = L('M0,400 H800', 2)
    for (let i = -8; i <= 8; i++) floor += L(`M${400 + i * 30},400 L${400 + i * 90},500`, 1)
    s += G(floor)
    s += seatedGuitarist('translate(250,330) scale(1.05)', { beard: true, shirt: '#f0eef4', trousers: C.night })
    s += dancer('translate(450,402) scale(.82)', { dress: C.red, shawl: false })
    s += dancer('translate(560,404) scale(.76) scale(-1,1)', { dress: C.sky, dots: true })
    s += dancer('translate(660,406) scale(.72)', { dress: C.butter, fan: true })
    return frame(s)
  },

  bus () {
    let s = W('M0,0 H800 V260 H0 Z', C.sky, 0.4) + Wc(650, 80, 46, C.butter, 0.9)
    // distant hills with white village
    s += W('M0,240 C120,160 260,170 380,210 C480,150 640,150 800,220 V300 H0 Z', C.lav, 0.5)
    s += G(L('M0,240 C120,160 260,170 380,210 C480,150 640,150 800,220', 1.6))
    for (const [x, y] of [[540, 178], [566, 172], [590, 176], [612, 182], [556, 160], [584, 156]]) s += `<rect x="${x}" y="${y}" width="20" height="16" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + `<rect x="${x + 7}" y="${y + 7}" width="5" height="6" fill="${INK}"/>`
    s += G(L('M600,140 v-24 h12 v24 M606,116 l0,-8', 1.4))
    // olive grove rows in perspective
    s += W('M0,300 H800 V500 H0 Z', C.sand, 0.7)
    for (let r = 0; r < 5; r++) {
      const y = 300 + r * 40
      const sc = 0.6 + r * 0.25
      for (let i = 0; i < 9; i++) s += olive(40 + i * 92 + (r % 2) * 40, y + 20, 18 * sc)
    }
    // winding road
    s += W('M360,300 C380,340 300,380 260,420 C220,460 240,490 260,500 H420 C400,470 400,440 440,400 C480,360 420,330 400,300 Z', '#ece4da', 0.95)
    s += G(L('M360,300 C380,340 300,380 260,420 C220,460 240,490 260,500 M400,300 C420,330 480,360 440,400 C400,440 400,470 420,500', 1.6) + L('M380,310 C380,340 340,370 310,410', 1.4, 'stroke-dasharray="8 10"'))
    // the bus
    const bus = 'M260,360 h170 c14,0 22,10 22,24 v46 h-210 v-52 c0,-10 8,-18 18,-18 z'
    s += W(bus, C.rose, 0.85) + W('M266,374 h174 v22 h-174 z', '#fff', 0.8)
    s += G(L(bus, 2.4) + L('M262,374 h176 v22 h-176 z M300,374 v22 M338,374 v22 M376,374 v22 M414,374 v22', 1.6) + `<circle cx="290" cy="432" r="14" fill="#fff" stroke="${INK}" stroke-width="2.2"/><circle cx="410" cy="432" r="14" fill="#fff" stroke="${INK}" stroke-width="2.2"/>` + L('M452,410 h6 M244,412 h-10', 2) + L('M270,404 h170', 1, 'opacity=".5"'))
    s += G(L('M250,380 C230,374 220,386 200,380 M240,396 C220,394 210,402 190,398', 1, 'opacity=".5"'))
    return frame(s)
  },

  esmeralda () {
    let s = W('M0,0 H800 V500 H0 Z', C.peach, 0.35) + W('M480,0 H800 V500 H520 C560,360 500,200 480,0 Z', C.lav, 0.4)
    // window with iron bars (reja)
    s += W('M560,60 h170 v260 h-170 z', C.sky, 0.55)
    s += G(L('M560,60 h170 v260 h-170 z', 2.4) + [600, 645, 690].map(x => L(`M${x},60 v260`, 1.6)).join('') + [140, 230].map(y => L(`M560,${y} h170`, 1.6)).join('') + L('M560,60 C600,30 690,30 730,60', 2))
    s += pot(600, 360) + pot(690, 360, C.rose)
    s += esmeraldaBust('translate(-30,0)', { cigarette: true })
    return frame(s)
  },

  bandits () {
    let s = W('M0,0 H800 V500 H0 Z', C.night, 0.5)
    // alley walls in perspective
    s += W('M0,0 L330,170 L330,400 L0,500 Z', C.lav, 0.6) + W('M800,0 L470,170 L470,400 L800,500 Z', C.lav, 0.6)
    s += H('M0,0 L330,170 L330,400 L0,500 Z', 'h1', 0.55) + H('M800,0 L470,170 L470,400 L800,500 Z', 'h2', 0.55)
    s += H('M330,170 L470,170 L470,400 L330,400 Z', 'h3', 0.25)
    s += Wc(400, 250, 40, C.butter, 0.55) // far light
    s += G(L('M0,0 L330,170 L330,400 L0,500 M800,0 L470,170 L470,400 L800,500 M330,400 L470,400', 2) +
      L('M60,90 v120 h50 v-94 M720,90 v120 h-50 v-94', 1.6) + L('M200,190 v80 h30 v-66', 1.4))
    // cobbles
    for (let i = 0; i < 40; i++) s += G(`<ellipse cx="${200 + (i * 73) % 420}" cy="${420 + (i * 37) % 70}" rx="${10 + (i % 3) * 3}" ry="5" fill="none" stroke="${INK}" stroke-width=".9" opacity=".6"/>`)
    // the three bandits
    s += stander('translate(330,410) scale(1.08)', { coat: C.night, hat: true, knife: true, shade: true, shadow: true, stubble: true })
    s += stander('translate(420,420) scale(.86)', { coat: C.night, shade: true, shadow: true })
    s += stander('translate(500,416) scale(1.02) scale(1.25,1)', { coat: C.night, hat: true, shade: true, shadow: true })
    // Johnny from behind with the case
    s += stander('translate(190,500) scale(1.45)', { coat: C.sky, case: true, back: true })
    s += G(L('M600,300 C620,260 600,220 630,200', 1, 'opacity=".4"'))
    return frame(s)
  },

  rescue () {
    let s = W('M0,0 H800 V500 H0 Z', C.night, 0.4) + moon(660, 80, 26)
    s += W('M0,60 L180,140 L180,420 L0,500 Z', C.lav, 0.6) + H('M0,60 L180,140 L180,420 L0,500 Z', 'h1', 0.5)
    s += W('M800,120 L640,170 L640,420 L800,500 Z', C.lav, 0.6) + H('M800,120 L640,170 L640,420 L800,500 Z', 'h2', 0.5)
    s += W('M0,430 H800 V500 H0 Z', C.sand, 0.5)
    s += G(L('M0,60 L180,140 L180,420 L0,500 M800,120 L640,170 L640,420 L800,500', 2))
    s += horse('translate(420,440) rotate(-24) scale(1.08)', { rear: true, color: C.brown, saddle: true })
    // rider: leaning forward, skirt and hair flying, one arm high
    s += W('M386,214 C364,226 352,262 362,292 C384,300 412,292 424,276 C424,252 410,226 386,214 Z', C.red, 0.85)
    s += G(L('M386,214 C364,226 352,262 362,292 C384,300 412,292 424,276 C424,252 410,226 386,214 Z', 2) + L(wave(362, 424, 288, 4, 9), 1.3))
    s += limb([[404, 280, 9], [430, 300, 8], [446, 330, 6.5]], C.skin)
    s += limb([[402, 170, 15], [398, 196, 15], [392, 222, 13]], C.rose)
    s += limb([[410, 172, 6], [440, 152, 5.5], [458, 124, 4.6]], C.skin)
    s += hand(458, 122, -70, 0.9, { n: 4, spread: 16 })
    s += limb([[396, 176, 6], [420, 196, 5.5], [446, 204, 4.5]], C.skin)
    s += `<g transform="translate(412,146) scale(-.62,.62)">${face({ liner: true, lips: true, brow: true, smile: true })}</g>`
    s += F('M398,132 C390,120 372,116 348,126 C330,134 312,132 294,140 C316,144 332,150 348,146 C366,142 380,146 396,154 Z', 0.92) + H('M398,132 C390,120 372,116 348,126 C330,134 312,132 294,140 C316,144 332,150 348,146 Z', 'h2', 0.5)
    s += carnation(420, 126, 7)
    // flying debris & motion lines
    s += G(L('M200,380 l60,-10 M210,400 l70,-6 M560,260 l60,-20 M570,280 l50,-12', 1.4, 'opacity=".6"'))
    return frame(s)
  },

  meeting () {
    let s = W('M0,0 H800 V320 H0 Z', C.night, 0.45) + moon(140, 80, 24) + stars([[260, 60], [330, 110], [520, 50], [620, 90], [720, 40]])
    // bridge arches
    s += W('M0,250 H800 V290 H0 Z', C.sand, 0.85)
    s += W('M0,290 H800 V500 H0 Z', C.sky, 0.55)
    let br = L('M0,250 H800 M0,290 H800', 2.2)
    for (let x = 0; x < 800; x += 200) {
      br += L(`M${x},290 C${x + 40},330 ${x + 160},330 ${x + 200},290`, 2)
      br += `<circle cx="${x + 100}" cy="270" r="14" fill="none" stroke="${INK}" stroke-width="1.6"/>`
      br += L(`M${x + 100},290 v-6`, 1)
    }
    for (let x = 30; x < 800; x += 24) br += L(`M${x},250 v-22`, 1.2)
    br += L('M0,228 H800', 1.6)
    s += G(br)
    for (let i = 0; i < 6; i++) s += A('ia-wave', G(L(wave(40 + i * 30, 760 - i * 20, 360 + i * 22, 2.5, 22), 1, 'opacity=".55"')), -i * 0.9)
    // lamp posts
    for (const x of [90, 690]) s += Wc(x, 130, 26, C.butter, 0.6) + G(L(`M${x},228 V140 M${x - 12},140 h24 l-4,-20 h-16 z`, 2))
    // the two of them
    s += stander('translate(330,250) scale(.95)', { coat: C.sky, case: true })
    s += dancer('translate(460,252) scale(.6) scale(-1,1)', { dress: C.red, shawl: true })
    s += G(L('M392,108 q10,-14 22,-4 q-4,14 -22,4 z', 1.2)) + Wc(403, 104, 9, C.rose, 0.8) // heart-ish note
    return frame(s)
  },

  brandy () {
    let s = W('M0,0 H800 V330 H0 Z', C.peach, 0.4) + W('M0,0 H800 V120 H0 Z', C.lav, 0.4)
    s += lemonTree(650, 330)
    // stairs
    s += W('M0,330 H800 V500 H0 Z', C.sand, 0.7)
    s += tiles(330, 40, C.sky)
    s += G(L('M0,420 H800 M0,460 H800', 1.6))
    s += pot(80, 330) + pot(140, 330, C.rose) + pot(720, 420)
    // Esmeralda on the steps: big bust portrait, laughing, glass of brandy on the step
    s += esmeraldaBust('translate(60,20) scale(.94)', { cigarette: true })
    s += W('M560,450 c0,26 34,26 34,0 z', C.ochre, 0.85)
    s += G(L('M554,430 c0,46 46,46 46,0 z M577,468 v24 M562,494 h30', 2))
    // laughter marks
    s += G(L('M388,100 l-10,-16 M410,94 l0,-20 M432,100 l12,-14', 2)) + notes(560, 160)
    return frame(s)
  },

  abuelo () {
    let s = W('M0,0 H800 V360 H0 Z', C.butter, 0.35)
    s += lemonTree(180, 360) + lemonTree(700, 340)
    s += W('M0,360 H800 V500 H0 Z', C.sand, 0.6)
    s += tiles(360, 70, C.sky)
    // well
    s += W('M560,280 h110 v80 h-110 z', '#fff', 0.7) + G(L('M560,280 h110 v80 h-110 z M550,280 h130 M572,280 V200 M658,280 V200 M560,200 h110 M615,200 v40', 2) + `<path d="M600,240 h30 v24 h-30 z" fill="none" stroke="${INK}" stroke-width="1.6"/>`)
    s += seatedGuitarist('translate(380,370) scale(1.08)', { cap: true, beard: true, shirt: '#f1ece2', trousers: C.brown, capColor: C.night })
    s += G(L('M326,250 C330,262 336,268 342,272 M444,236 c6,6 10,8 14,6', 1.2))
    s += pot(110, 430) + pot(260, 440, C.rose)
    return frame(s)
  },

  kitchen () {
    let s = W('M0,0 H800 V500 H0 Z', C.peach, 0.32)
    s += tiles(180, 120, C.mint)
    // window
    s += W('M80,40 h150 v120 h-150 z', C.sky, 0.6) + G(L('M80,40 h150 v120 h-150 z M155,40 v120 M80,100 h150', 2))
    // shelf with jars, hanging garlic and peppers
    s += G(L('M300,90 h260', 3))
    for (const [x, col] of [[320, C.ochre], [370, C.red], [420, C.mint], [470, C.butter], [520, C.rose]]) s += W(`M${x},90 v-34 h30 v34 z`, col, 0.8) + G(L(`M${x},90 v-34 h30 v34 M${x - 2},56 h34`, 1.6))
    for (let i = 0; i < 5; i++) s += Wc(640 + i * 8, 70 + i * 22, 11, '#fff', 0.95) + G(`<circle cx="${640 + i * 8}" cy="${70 + i * 22}" r="11" fill="none" stroke="${INK}" stroke-width="1.4"/>`)
    s += G(L('M640,40 C650,90 670,140 672,170', 1.4))
    for (let i = 0; i < 4; i++) s += W(`M${720 + i * 10},${60 + i * 26} l8,20 l-14,4 z`, C.red, 0.9)
    // stove & pot with steam
    s += W('M80,300 H520 V500 H80 Z', '#fff', 0.55) + G(L('M80,300 H520 V500 H80 Z M80,330 H520', 2.2) + `<circle cx="180" cy="420" r="30" fill="none" stroke="${INK}" stroke-width="1.6"/>` + `<circle cx="300" cy="420" r="30" fill="none" stroke="${INK}" stroke-width="1.6"/>`)
    s += W('M240,240 h150 v60 c0,14 -150,14 -150,0 z', C.sky, 0.85) + G(L('M240,240 h150 v60 c0,14 -150,14 -150,0 z M232,240 h166 M232,256 h-14 M398,256 h14', 2.2))
    s += Wc(316, 290, 30, C.ochre, 0.6) // flame glow
    s += A('ia-rise', G(L('M270,230 C254,200 290,184 274,150', 1.6, 'opacity=".55"'))) + A('ia-rise', G(L('M310,228 C326,196 296,180 316,140', 1.6, 'opacity=".55"')), -2.3) + A('ia-rise', G(L('M350,230 C336,206 364,190 352,160', 1.6, 'opacity=".55"')), -4.6)
    // Esmeralda stirring, singing
    s += dancer('translate(520,500) scale(.95)', { dress: C.rose, dots: true, pose: 'stir' })
    s += W('M500,334 C516,328 536,328 546,334 L548,400 C530,408 512,408 498,400 Z', '#fff', 0.85) + G(L('M500,334 C516,328 536,328 546,334 L548,400 C530,408 512,408 498,400 Z', 1.6)) // apron
    s += G(L('M444,306 L360,262', 3) + L('M360,262 c-6,4 -6,10 2,10', 2))
    s += notes(640, 210) + notes(700, 160)
    return frame(s)
  },

  hands () {
    let s = W('M0,0 H800 V500 H0 Z', C.lav, 0.3)
    // close-up of the soundboard and strings, horizontal
    s += W('M-40,40 C200,20 520,30 860,60 V460 C520,490 200,480 -40,460 Z', C.ochre, 0.7)
    s += W('M300,150 C340,140 420,160 440,220 C440,300 360,330 320,320 Z', C.peach, 0.55) // golpeador
    s += G(`<circle cx="210" cy="250" r="110" fill="${INK}" opacity=".9"/>` + `<circle cx="210" cy="250" r="126" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="210" cy="250" r="138" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3"/>`)
    s += G([200, 225, 250, 275, 300, 325].map((y, i) => L(`M-40,${y - 10 + i * 4} L860,${y + i * 6}`, 1 + i * 0.25)).join(''))
    // the right hand in rasgueado: wrist from the bottom right, fingers flicking open over the strings
    s += limb([[800, 470, 64], [720, 400, 58], [640, 330, 52]], C.skin, { w: 2.4 })
    const fingers = [
      [[600, 300, 14], [548, 262, 12], [506, 226, 10], [478, 196, 8.5]],
      [[624, 290, 14], [592, 230, 12.5], [568, 180, 10.5], [552, 146, 9]],
      [[650, 292, 13.5], [640, 228, 12], [632, 178, 10], [626, 146, 8.5]],
      [[676, 306, 12.5], [684, 254, 11], [690, 214, 9], [692, 188, 7.5]]
    ]
    for (const f of fingers) {
      s += limb(f, C.skin, { w: 2 })
      const e = f[f.length - 1]
      const p = f[f.length - 2]
      const a = Math.atan2(e[1] - p[1], e[0] - p[0])
      s += G(`<ellipse cx="${(e[0] - Math.cos(a) * 3).toFixed(1)}" cy="${(e[1] - Math.sin(a) * 3).toFixed(1)}" rx="${(e[2] * 0.75).toFixed(1)}" ry="${(e[2] * 0.55).toFixed(1)}" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(e[0] - Math.cos(a) * 3).toFixed(1)} ${(e[1] - Math.sin(a) * 3).toFixed(1)})" fill="#fff" opacity=".7" stroke="${INK}" stroke-width="1"/>`)
      const m = f[1]
      s += G(L(`M${m[0] - 6},${m[1] + 2} q6,4 12,0 M${m[0] - 5},${m[1] + 6} q5,3 10,0`, 0.9, 'opacity=".7"'))
    }
    // thumb resting on the bass string
    s += limb([[640, 360, 16], [596, 352, 13], [560, 336, 10], [536, 318, 8]], C.skin, { w: 2 })
    s += S('M660,330 C700,360 740,400 800,430 L800,500 C740,470 690,430 650,380 Z', 0.35)
    // motion arcs
    s += G(L('M440,160 C460,120 520,100 560,110 M420,200 C430,150 480,120 520,120 M460,130 l-6,-12', 1.4, 'opacity=".55"'))
    s += G(L('M450,170 l-12,-4 M436,212 l-12,-2', 2))
    return frame(s)
  },

  ride () {
    let s = W('M0,0 H800 V330 H0 Z', C.peach, 0.6) + W('M0,0 H800 V150 H0 Z', C.lav, 0.5)
    s += Wc(560, 260, 90, C.butter, 0.9) + Wc(560, 260, 130, C.rose, 0.3)
    s += W('M0,300 C160,250 300,270 420,300 C520,240 680,230 800,280 V500 H0 Z', C.ochre, 0.7)
    s += W('M0,380 C200,330 520,350 800,330 V500 H0 Z', C.butter, 0.75)
    s += G(L('M0,300 C160,250 300,270 420,300 C520,240 680,230 800,280', 1.8) + L('M0,380 C200,330 520,350 800,330', 1.6))
    for (let i = 0; i < 60; i++) s += G(L(`M${(i * 53) % 800},${400 + (i * 29) % 90} l${(i % 5) - 2},-14`, 0.9))
    s += olive(120, 300, 30) + olive(690, 290, 24)
    // horse with two riders at the top of the hill
    s += horse('translate(400,340) scale(.9)', { color: C.brown })
    // Johnny behind (blue shirt), Esmeralda in front (rose), both seated on the bare back
    s += limb([[352, 200, 13], [350, 222, 13], [352, 246, 12]], C.sky)
    s += limb([[354, 244, 9], [372, 262, 8], [370, 296, 6.5]], C.night)
    s += `<g transform="translate(350,182) scale(.5)">${face({ look: 'side', stubble: true })}</g>`
    s += F('M338,172 C338,158 356,154 366,162 C360,162 350,166 344,176 Z', 0.9)
    s += limb([[392, 202, 12], [390, 224, 12], [392, 246, 11]], C.rose)
    s += limb([[392, 244, 8], [412, 262, 7], [410, 294, 6]], C.red)
    s += limb([[362, 206, 5], [380, 222, 4.5], [394, 232, 4]], C.sky) // his arm around her waist
    s += limb([[396, 206, 5], [414, 214, 4.5], [428, 206, 4]], C.skin) // her hand on the reins
    s += `<g transform="translate(394,184) scale(-.5,.5)">${face({ liner: true, lips: true, smile: true })}</g>`
    s += F('M386,172 C380,160 392,154 402,158 C410,162 408,170 404,176 C398,174 392,176 386,172 Z M386,176 C370,182 358,200 350,222 C364,206 376,196 390,190 Z', 0.92)
    s += carnation(400, 166, 5)
    s += G(L('M428,206 C460,196 500,180 520,150', 1.2))
    s += G(L('M660,120 q10,-8 20,0 q10,-8 20,0 M600,90 q8,-6 16,0 q8,-6 16,0', 1.4))
    return frame(s)
  },

  bridge () {
    let s = W('M0,0 H800 V300 H0 Z', C.rose, 0.45) + W('M0,0 H800 V140 H0 Z', C.lav, 0.55) + Wc(200, 220, 60, C.butter, 0.8)
    // Triana bridge: two big arches with iron circles + chapel tower
    s += W('M0,240 H800 V500 H0 Z', C.sky, 0.6)
    s += W('M40,200 H760 V230 H40 Z', C.sand, 0.85)
    let br = L('M40,200 H760 M40,230 H760', 2.2)
    for (const [x1, x2] of [[60, 300], [300, 540], [540, 780]]) {
      br += L(`M${x1},230 C${x1 + 50},300 ${x2 - 50},300 ${x2},230`, 2.2)
      for (let k = 0; k < 6; k++) { const cx = x1 + 30 + k * ((x2 - x1 - 60) / 5); br += `<circle cx="${cx}" cy="${245 + Math.sin(k / 5 * Math.PI) * 10}" r="11" fill="none" stroke="${INK}" stroke-width="1.5"/>` }
    }
    for (const x of [60, 300, 540, 780]) br += L(`M${x - 14},230 v90 h28 v-90`, 2)
    for (let x = 52; x < 760; x += 20) br += L(`M${x},200 v-16`, 1)
    br += L('M40,184 H760', 1.6)
    s += G(br)
    // Capillita del Carmen
    s += W('M690,200 v-100 h40 v100 z', C.ochre, 0.8) + W('M694,100 c0,-30 32,-30 32,0 z', C.sky, 0.9)
    s += G(L('M690,200 v-100 h40 v100 M694,100 c0,-30 32,-30 32,0 M710,70 v-14 M704,62 h12 M702,150 c0,-16 16,-16 16,0 v20 h-16 z', 1.8))
    // Triana houses on the far bank
    for (let i = 0; i < 8; i++) s += W(`M${40 + i * 70},200 v-${40 + (i % 3) * 16} h60 v${40 + (i % 3) * 16} z`, [C.butter, C.rose, '#fff', C.peach][i % 4], 0.7)
    // reflections & lights
    for (let i = 0; i < 8; i++) s += G(L(wave(40 + i * 20, 760 - i * 30, 330 + i * 20, 3, 20), 1, 'opacity=".55"'))
    for (const x of [120, 260, 420, 600]) s += Wc(x, 340, 6, C.butter, 0.9) + W(`M${x - 3},350 h6 v60 h-6 z`, C.butter, 0.5)
    // tiny figure on the bridge with guitar
    s += stander('translate(420,200) scale(.32)', { coat: C.night, case: true })
    return frame(s)
  },

  guitar () {
    let s = W('M0,0 H800 V500 H0 Z', C.mint, 0.3)
    s += tiles(400, 100, C.sky)
    // chair
    s += W('M300,250 h200 v30 h-200 z', C.brown, 0.6)
    s += G(L('M300,250 h200 v30 h-200 z M310,280 v120 M490,280 v120 M310,250 L300,60 M490,250 L500,60 M300,60 h200 M304,110 h192 M306,160 h190', 2.6) + H('M300,250 h200 v30 h-200 z', 'h1', 0.5))
    // empty open case on the floor
    s += W('M110,470 C90,420 120,380 170,380 C230,380 250,420 300,420 C360,420 380,380 420,400 C450,420 450,470 420,480 Z', C.rose, 0.7)
    s += G(L('M110,470 C90,420 120,380 170,380 C230,380 250,420 300,420 C360,420 380,380 420,400 C450,420 450,470 420,480 Z', 2.2) + L('M120,466 C110,430 134,398 170,398 C226,398 244,436 300,436 C352,436 372,404 408,414', 1.2, 'stroke-dasharray="4 4"'))
    s += guitar('translate(520,260) rotate(-8) scale(.72)', C.ochre, { crack: true })
    s += carnation(380, 236, 12)
    s += G(L('M600,120 C640,90 680,110 700,80', 1, 'opacity=".4"'))
    return frame(s)
  },

  concert () {
    let s = W('M0,0 H800 V500 H0 Z', C.night, 0.55)
    // galleries of the corral
    for (const y of [60, 140]) {
      s += W(`M0,${y} H800 V${y + 50} H0 Z`, C.brown, 0.5)
      let g = L(`M0,${y} H800 M0,${y + 50} H800`, 2)
      for (let x = 20; x < 800; x += 36) g += L(`M${x},${y + 10} v40`, 1.2) + L(`M${x},${y + 10} q18,-10 36,0`, 1)
      s += G(g)
    }
    for (const x of [60, 120, 690, 740]) s += Wc(x, 40, 10, C.butter, 0.9) + Wc(x, 120, 10, C.butter, 0.9)
    // spotlights
    s += `<path d="M220,0 L160,420 L360,420 L300,0 Z" fill="${C.butter}" opacity=".45" filter="url(#__soft)"/>`
    s += `<path d="M500,0 L420,420 L640,420 L560,0 Z" fill="${C.rose}" opacity=".45" filter="url(#__soft)"/>`
    // stage
    s += W('M0,400 H800 V430 H0 Z', C.ochre, 0.7) + G(L('M0,400 H800 M0,430 H800', 2))
    s += seatedGuitarist('translate(260,330) scale(1)', { shirt: '#fff', trousers: C.night })
    s += dancer('translate(520,402) scale(.86)', { dress: C.red, shawl: true, fan: true })
    // audience heads
    for (let i = 0; i < 22; i++) { const x = i * 38 + 6; const y = 486 - (i % 3) * 5; s += F(`M${x - 4},500 C${x - 4},${y - 4} ${x + 34},${y - 4} ${x + 34},500 Z`, 0.82) + `<ellipse cx="${x + 15}" cy="${y - 14}" rx="9" ry="11" fill="${INK}" opacity=".85"/>` }
    s += notes(380, 120) + notes(640, 80)
    return frame(s)
  },

  duet () {
    let s = W('M0,0 H800 V500 H0 Z', C.lav, 0.4) + Wc(400, 180, 200, C.rose, 0.35) + Wc(400, 180, 120, C.butter, 0.45)
    s += stars([[80, 60], [160, 120], [640, 70], [720, 140], [540, 40]])
    s += W('M0,420 H800 V500 H0 Z', C.sand, 0.6) + tiles(420, 80, C.sky)
    s += seatedGuitarist('translate(330,350) scale(1.1)', { shirt: C.sky, trousers: C.night, crack: true })
    // Esmeralda standing behind, singing, hand on his shoulder
    s += dancer('translate(480,420) scale(.98) scale(-1,1)', { dress: C.red, shawl: true, pose: 'sing' })
    s += G(L('M490,120 c10,-10 24,-10 30,0 M500,100 c14,-14 34,-14 42,0', 1.6, 'opacity=".7"'))
    s += carnation(250, 430, 10)
    return frame(s)
  }
}

export const VIEWBOX = `0 0 ${VW} ${VH}`
export { INK }
