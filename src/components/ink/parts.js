// Small drawing kit for the ink illustrations.
// Everything is plain SVG markup; "__" is replaced by a unique id prefix per instance.

export const INK = '#2a2230'
export const SEPIA = '#5d4a55'
export const C = {
  rose: '#f4b3c2', red: '#e0566f', sky: '#b4d2ee', blue: '#7fa7d0', mint: '#bfe6d2', green: '#8cc7a4',
  butter: '#fae6a6', ochre: '#efc469', lav: '#d9cdf3', peach: '#f8cfb2', skin: '#efc3a4', sand: '#f3dfc4', brown: '#b98a66', night: '#a9a6cf', white: '#fbf8f2'
}

/** shared filters and hatch patterns */
export function defs () {
  return `<defs>
  <filter id="__ink" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="a"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="17" result="n2"/>
    <feDisplacementMap in="SourceGraphic" in2="n2" scale="5" xChannelSelector="G" yChannelSelector="R" result="b"/>
    <feComponentTransfer in="b" result="b2"><feFuncA type="linear" slope="0.32"/></feComponentTransfer>
    <feMerge><feMergeNode in="b2"/><feMergeNode in="a"/></feMerge>
  </filter>
  <filter id="__wash" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="9" result="t"/>
    <feDisplacementMap in="SourceGraphic" in2="t" scale="20" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="1.2" result="g"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="3" result="p"/>
    <feColorMatrix in="p" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25" result="pm"/>
    <feComposite in="g" in2="pm" operator="in"/>
  </filter>
  <filter id="__soft"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="__grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="2"/>
    <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0.16 0"/>
  </filter>
  <pattern id="__h1" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="4.4" stroke="${INK}" stroke-width="0.8"/></pattern>
  <pattern id="__h2" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)"><line x1="0" y1="0" x2="0" y2="4.4" stroke="${INK}" stroke-width="0.8"/></pattern>
  <pattern id="__h3" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><line x1="0" y1="0" x2="0" y2="3" stroke="${INK}" stroke-width="1"/></pattern>
  <pattern id="__hx" width="4.6" height="4.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4.6" stroke="${INK}" stroke-width="0.8"/><line x1="0" y1="0" x2="4.6" y2="0" stroke="${INK}" stroke-width="0.6"/></pattern>
  <pattern id="__dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="${INK}"/><circle cx="4" cy="3.6" r=".55" fill="${INK}"/></pattern>
  <radialGradient id="__vig" cx="50%" cy="48%" r="70%"><stop offset="62%" stop-color="#fffdf8" stop-opacity="0"/><stop offset="100%" stop-color="#cbb6a4" stop-opacity=".6"/></radialGradient>
</defs>`
}

/** watercolor wash */
export const W = (d, fill, op = 0.7) => `<path d="${d}" fill="${fill}" opacity="${op}" filter="url(#__wash)"/>`
export const Wc = (cx, cy, r, fill, op = 0.7) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${op}" filter="url(#__wash)"/>`
/** grey ink wash for shadows and volume */
export const S = (d, op = 0.22) => `<path d="${d}" fill="${SEPIA}" opacity="${op}" filter="url(#__wash)"/>`
/** ink line */
export const L = (d, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
/** ink filled shape */
export const F = (d, op = 1) => `<path d="${d}" fill="${INK}" opacity="${op}"/>`
/** hatched area */
export const H = (d, pat = 'h1', op = 0.55) => `<path d="${d}" fill="url(#__${pat})" opacity="${op}"/>`
/** group with sketchy ink filter */
export const G = (inner, tr = '') => `<g filter="url(#__ink)" ${tr ? `transform="${tr}"` : ''}>${inner}</g>`

// ── geometry helpers ─────────────────────────────────────────
function catmull (pts, seg = 8) {
  const out = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    for (let k = 0; k < seg; k++) {
      const t = k / seg; const t2 = t * t; const t3 = t2 * t
      const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]), p1[2] + (p2[2] - p1[2]) * t])
    }
  }
  out.push(pts[pts.length - 1])
  return out
}
/**
 * A tapered limb along a spine: pts = [[x, y, halfWidth], ...].
 * Returns the closed outline (smooth), used for arms, legs, fingers, necks.
 */
export function limbPath (pts) {
  const p = catmull(pts)
  const left = []; const right = []
  for (let i = 0; i < p.length; i++) {
    const a = p[Math.max(0, i - 1)]; const b = p[Math.min(p.length - 1, i + 1)]
    let dx = b[0] - a[0]; let dy = b[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    dx /= len; dy /= len
    const w = p[i][2]
    left.push([p[i][0] - dy * w, p[i][1] + dx * w])
    right.push([p[i][0] + dy * w, p[i][1] - dx * w])
  }
  const f = (q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`
  const wEnd = p[p.length - 1][2]; const wStart = p[0][2]
  let d = `M${f(left[0])}`
  for (let i = 1; i < left.length; i++) d += ` L${f(left[i])}`
  d += ` A${wEnd.toFixed(1)},${wEnd.toFixed(1)} 0 0 0 ${f(right[right.length - 1])}`
  for (let i = right.length - 2; i >= 0; i--) d += ` L${f(right[i])}`
  d += ` A${wStart.toFixed(1)},${wStart.toFixed(1)} 0 0 0 ${f(left[0])} Z`
  return d
}
/** limb with wash colour, a shadow side and an ink outline */
export function limb (pts, col = C.skin, o = {}) {
  const d = limbPath(pts)
  let s = W(d, col, o.op ?? 0.8)
  if (o.shade !== false) {
    const sh = pts.map(([x, y, w]) => [x + w * 0.35, y + w * 0.2, w * 0.55])
    s += S(limbPath(sh), 0.18)
  }
  s += G(L(d, o.w ?? 1.8))
  return s
}
/**
 * A hand at the wrist (x,y), pointing in direction ang (deg), scale s.
 * Drawn in its own frame: palm towards +y, four fingers of different length with two joints,
 * a thumb from the side of the palm, nails and knuckle creases.
 *  o.curl: true / 0..1 (how much the fingers close), o.spread: degrees between fingers,
 *  o.len: legacy finger length (14 = normal), o.flip: mirror (left hand), o.thumb: false to hide it
 */
export function hand (x, y, ang = 0, s = 1, o = {}) {
  const curl = o.curl === true ? 0.7 : (typeof o.curl === 'number' ? o.curl : 0.12)
  const spread = (o.spread ?? 9) * 0.6
  const k = (o.len ?? 14) / 14
  const rad = (d) => (d * Math.PI) / 180
  const P = (px, py, a) => [px + Math.cos(rad(a)) * 1, py + Math.sin(rad(a)) * 1]
  void P
  const skin = o.skin || C.skin
  const fingers = [
    { y: -4.6, len: 11.5, w: 2.35 },
    { y: -1.5, len: 12.6, w: 2.45 },
    { y: 1.6, len: 11.8, w: 2.3 },
    { y: 4.6, len: 9.4, w: 2.0 }
  ]
  let inner = ''
  // palm: narrow at the wrist, wide at the knuckles
  const palm = 'M-1,-4.6 C3,-6.4 9,-7.2 12.6,-6.6 C13.6,-3 13.6,3 12.8,6.4 C9,7.6 3,7 -1,4.6 Z'
  inner += W(palm, skin, 0.88) + S('M2,1 C6,4 10,5 12.6,5.4 C9,7.4 3,7 -1,4.6 Z', 0.22)
  // thumb, from the side of the palm (drawn before the fingers so they overlap it)
  if (o.thumb !== false) {
    const tc = curl * 34
    const t1 = [2.5, -5.2]; const ta = -58 + tc
    const t2 = [t1[0] + Math.cos(rad(ta)) * 6.5 * k, t1[1] + Math.sin(rad(ta)) * 6.5 * k]
    const t3 = [t2[0] + Math.cos(rad(ta + 22 + tc)) * 5.5 * k, t2[1] + Math.sin(rad(ta + 22 + tc)) * 5.5 * k]
    inner += limb([[t1[0], t1[1], 3.1], [t2[0], t2[1], 2.6], [t3[0], t3[1], 2.1]], skin, { shade: false, w: 1.1 })
    inner += `<ellipse cx="${(t3[0] - Math.cos(rad(ta + 22)) * 1.2).toFixed(2)}" cy="${(t3[1] - Math.sin(rad(ta + 22)) * 1.2).toFixed(2)}" rx="1.3" ry=".95" transform="rotate(${(ta + 22).toFixed(0)} ${t3[0].toFixed(2)} ${t3[1].toFixed(2)})" fill="#fff6ef" stroke="${INK}" stroke-width=".45"/>`
  }
  fingers.forEach((f, i) => {
    const a = (i - 1.5) * spread
    const L1 = f.len * 0.56 * k; const L2 = f.len * 0.44 * k
    const bend = curl * (70 + i * 6)
    const b0 = [12.4, f.y]
    const j1 = [b0[0] + Math.cos(rad(a)) * L1, b0[1] + Math.sin(rad(a)) * L1]
    const j2 = [j1[0] + Math.cos(rad(a + bend)) * L2, j1[1] + Math.sin(rad(a + bend)) * L2]
    inner += limb([[b0[0] - 1.2, b0[1], f.w * 1.05], [j1[0], j1[1], f.w * 0.92], [j2[0], j2[1], f.w * 0.78]], skin, { shade: false, w: 1.05 })
    // nail and knuckle crease
    const na = a + bend
    const nx = j2[0] - Math.cos(rad(na)) * 1.4; const ny = j2[1] - Math.sin(rad(na)) * 1.4
    inner += `<ellipse cx="${nx.toFixed(2)}" cy="${ny.toFixed(2)}" rx="${(f.w * 0.55).toFixed(2)}" ry="${(f.w * 0.42).toFixed(2)}" transform="rotate(${na.toFixed(0)} ${nx.toFixed(2)} ${ny.toFixed(2)})" fill="#fff6ef" stroke="${INK}" stroke-width=".45" opacity=".9"/>`
    const cx = j1[0]; const cy = j1[1]
    inner += `<path d="M${(cx - Math.sin(rad(a)) * f.w * 0.6).toFixed(2)},${(cy + Math.cos(rad(a)) * f.w * 0.6).toFixed(2)} L${(cx + Math.sin(rad(a)) * f.w * 0.6).toFixed(2)},${(cy - Math.cos(rad(a)) * f.w * 0.6).toFixed(2)}" stroke="${INK}" stroke-width=".5" opacity=".55"/>`
  })
  inner += G(L('M-1,-4.6 C3,-6.4 9,-7.2 12.6,-6.6 M-1,4.6 C3,7 9,7.6 12.8,6.4', 1.15) + L('M4,-1 C7,0 9,0.5 11,0', 0.6, 'opacity=".45"'))
  const sc = o.flip ? `scale(${s},${-s})` : `scale(${s})`
  return `<g transform="translate(${x},${y}) rotate(${ang}) ${sc}">${inner}</g>`
}

/** wavy line from (x1,y) to (x2,y): ruffles, water */
export function wave (x1, x2, y, amp = 4, step = 14) {
  let d = `M${x1},${y}`
  let up = true
  for (let x = x1; x < x2; x += step) {
    const nx = Math.min(x + step, x2)
    d += ` Q${(x + nx) / 2},${y + (up ? -amp : amp)} ${nx},${y}`
    up = !up
  }
  return d
}

/** many short parallel strokes (sketchy shading) in a rectangle */
export function strokes (x, y, w, h, n = 10, slant = 8, width = 1) {
  let out = ''
  for (let i = 0; i < n; i++) {
    const xx = x + (w * i) / n
    out += L(`M${xx.toFixed(1)},${y + h} l${slant},${-h}`, width)
  }
  return out
}

/** paper background, grain and vignette */
export function paper (w, h, tint = '#fffdf8') {
  return `<rect width="${w}" height="${h}" fill="${tint}"/>`
}
export function finish (w, h) {
  return `<rect width="${w}" height="${h}" fill="url(#__vig)"/><rect width="${w}" height="${h}" filter="url(#__grain)" opacity=".9"/>`
}

/**
 * Flamenco guitar. Local coords: body centre at 0,0, neck pointing up (-y).
 */
export function guitar (tr, color = C.ochre, opts = {}) {
  const body = 'M0,-70 C28,-71 41,-56 39,-38 C37,-22 27,-15 30,0 C33,18 58,27 57,59 C55,93 27,105 0,105 C-27,105 -55,93 -57,59 C-58,27 -33,18 -30,0 C-27,-15 -37,-22 -39,-38 C-41,-56 -28,-71 0,-70 Z'
  let s = ''
  s += W(body, color, 0.8)
  s += S('M20,-60 C36,-50 40,-34 32,-14 C28,0 40,20 52,40 C58,70 46,96 20,104 C40,80 44,50 30,20 C22,0 26,-30 20,-60 Z', 0.3)
  s += W('M6,-2 C22,0 30,18 26,34 C18,44 6,40 2,30 Z', C.peach, 0.55) // tap plate
  s += G(
    L(body, 2.4) +
    `<circle cx="0" cy="-22" r="15" fill="${INK}" opacity=".9"/>` +
    `<circle cx="0" cy="-22" r="19" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="2 2"/>` +
    `<circle cx="0" cy="-22" r="22" fill="none" stroke="${INK}" stroke-width=".8"/>` +
    L('M-24,58 h48 v9 h-48 z', 1.6) + F('M-24,58 h48 v3 h-48 z', 0.7) +
    L('M-8,-68 L-7,-252 L7,-252 L8,-68', 2) +
    H('M-8,-68 L-7,-252 L7,-252 L8,-68 Z', 'h3', 0.45) +
    L('M-11,-252 L-13,-300 Q0,-306 13,-300 L11,-252 Z', 2) + F('M-6,-292 h4 v30 h-4 z M2,-292 h4 v30 h-4 z', 0.75) +
    [-14, 14].map(x => [-290, -276, -262].map(y => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff" stroke="${INK}" stroke-width="1"/>`).join('')).join('') +
    (opts.frets === false ? '' : [-90, -112, -132, -150, -167, -183, -198, -212, -225, -237].map(y => L(`M-7,${y} h14`, 0.8)).join('')) +
    [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map(x => L(`M${x},-252 L${x * 1.5},62`, 0.45, 'opacity=".8"')).join('') +
    (opts.crack ? L('M-14,-46 l6,-6 l2,-9 l5,-5', 1.1) : '')
  )
  return `<g transform="${tr}">${s}</g>`
}

/** a face in 3/4 view, looking to the viewer's left (flip with scale(-1,1)). centre of head at 0,0, ~60 tall */
export function face (o = {}) {
  const skin = o.skin || C.skin
  const head = 'M-14,-30 C-24,-26 -28,-12 -27,2 C-26,14 -20,24 -10,30 C-4,33 4,33 9,30 C17,25 23,15 25,4 L26,-6 C26,-22 16,-32 2,-33 C-4,-33 -10,-32 -14,-30 Z'
  let s = W(head, skin, 0.85)
  s += S('M10,-30 C22,-24 26,-8 24,6 C22,18 16,26 8,30 C14,18 16,4 14,-10 C13,-20 12,-26 10,-30 Z', 0.3)
  s += G(
    L('M-14,-30 C-24,-26 -28,-12 -27,2 C-26,14 -20,24 -10,30 C-4,33 4,33 9,30 C17,25 23,15 25,4', 1.8) +
    L('M24,-6 c6,-3 9,4 6,10 c-2,4 -5,5 -7,3', 1.4) +
    (o.look === 'down'
      ? L('M-20,-5 q5,3 10,0 M-1,-6 q6,3 12,0', 1.4)
      : L('M-21,-6 C-18,-10 -12,-10 -9,-6 C-12,-4 -18,-4 -21,-6 Z M-1,-7 C3,-11 10,-11 13,-7 C10,-4 3,-4 -1,-7 Z', 1.2) + `<circle cx="-14" cy="-6.5" r="1.9" fill="${INK}"/><circle cx="5" cy="-7.5" r="2" fill="${INK}"/>`) +
    (o.liner ? L('M-22,-7 C-18,-12 -11,-12 -8,-8 l4,-2 M-2,-8 C2,-13 10,-13 14,-8 l4,-2', 1.6) : '') +
    L(`M-22,-14 C-18,-${o.brow ? 18 : 16} -12,-17 -8,-15 M-1,-16 C4,-${o.brow ? 20 : 18} 11,-19 15,-15`, o.brow ? 2.4 : 1.8) +
    L('M-6,-5 C-7,3 -11,8 -11,11 C-8,13 -4,13 -1,11', 1.3) +
    (o.smile
      ? L('M-14,18 C-8,23 2,23 8,17', 1.6) + L('M-12,19 C-6,21 2,21 6,18', 0.8)
      : L('M-13,19 C-8,21 0,21 6,18', 1.5)) +
    L('M-9,25 q5,2 10,0', 0.9, 'opacity=".6"')
  )
  if (o.lips) s += W('M-13,18 C-9,15 -5,16 -3,17 C-1,16 3,15 6,17 C2,23 -9,23 -13,18 Z', C.red, 0.75)
  if (o.blush) s += Wc(-18, 8, 7, C.rose, 0.45)
  if (o.stubble) s += H('M-24,10 C-20,24 -8,32 2,32 C12,31 20,24 24,10 C16,20 6,24 -2,23 C-10,22 -18,18 -24,10 Z', 'dots', 0.7)
  return s
}

/** frontal seated guitarist, origin at seat centre. opts: cap, beard, hair, shirt */
export function seatedGuitarist (tr, o = {}) {
  const shirt = o.shirt || C.sky
  const pants = o.trousers || C.night
  let s = ''
  s += G(L('M-46,6 h92 M-40,6 L-46,96 M40,6 L46,96 M-34,6 L-38,-60 M34,6 L38,-60 M-38,-60 h76 M-38,-40 h76', 2.2))
  s += S('M-60,100 C-40,92 60,92 90,104 C60,112 -40,112 -60,100 Z', 0.35)
  s += limb([[18, -6, 15], [52, 10, 14], [64, 26, 11], [68, 64, 9], [72, 96, 8]], pants, { w: 2 })
  s += limb([[-20, -6, 16], [-52, -12, 14], [-74, -10, 12], [-70, 30, 9], [-62, 70, 8], [-60, 92, 7]], pants, { w: 2 })
  s += F('M-68,98 l24,0 c4,4 2,8 -4,8 l-20,0 c-6,0 -6,-8 0,-8 z M66,102 l22,0 c4,4 0,8 -4,8 l-18,0 c-6,0 -6,-8 0,-8 z', 0.85)
  const torso = 'M-42,-118 C-50,-90 -48,-40 -36,-6 L32,-6 C44,-40 48,-90 42,-118 C24,-130 -24,-130 -42,-118 Z'
  s += W(torso, shirt, 0.78)
  s += S('M10,-122 C30,-120 44,-100 42,-70 C40,-40 36,-20 30,-6 L10,-6 C18,-40 20,-90 10,-122 Z', 0.28)
  s += G(L(torso, 2.2) + L('M-14,-126 L0,-100 L14,-126', 1.6) + L('M0,-100 L0,-10', 0.9, 'opacity=".6"') + L('M-30,-80 c6,10 6,22 2,32 M24,-90 c-4,12 -2,30 4,42 M-20,-30 c10,4 24,4 34,0', 1, 'opacity=".7"'))
  s += guitar('translate(-26,-40) rotate(56) scale(.5)', o.guitar || C.ochre, { crack: o.crack })
  s += limb([[-40, -114, 10], [-58, -92, 9], [-62, -66, 8], [-46, -50, 7], [-28, -44, 6]], shirt, { w: 2 })
  s += hand(-30, -44, -30, 0.9, { n: 4, spread: 12, len: 13, curl: true })
  s += limb([[40, -114, 10], [56, -96, 9], [62, -74, 8], [54, -72, 7], [44, -78, 6]], shirt, { w: 2 })
  s += hand(42, -80, -120, 0.85, { n: 4, spread: 10, len: 13, curl: true })
  s += limb([[0, -124, 9], [1, -138, 8]], o.skin || C.skin, { w: 1.8 })
  s += `<g transform="translate(2,-163) scale(.78)">${face({ look: 'down', stubble: o.stubble, skin: o.skin })}</g>`
  if (o.beard) s += H('M-16,-150 C-14,-140 -6,-136 2,-136 C10,-136 17,-141 19,-150 C12,-146 8,-144 2,-144 C-6,-144 -12,-146 -16,-150 Z', 'dots', 0.95) + S('M-16,-150 C-14,-140 -6,-136 2,-136 C10,-136 17,-141 19,-150 Z', 0.3)
  if (o.cap) {
    const cap = 'M-24,-180 C-22,-198 -2,-206 14,-202 C28,-198 34,-188 32,-178 C22,-184 -10,-184 -24,-180 Z'
    s += W(cap, o.capColor || C.brown, 0.85) + H(cap, 'h1', 0.5)
    s += G(L(cap, 2.2) + L('M-28,-179 C-12,-174 20,-174 36,-177', 2.6))
    s += F('M-21,-176 C-24,-170 -24,-164 -22,-160 L-18,-172 Z M24,-176 C27,-168 26,-162 24,-158 L21,-172 Z', 0.4)
  } else {
    const hair = o.hair || 'M-22,-170 C-28,-192 -10,-204 6,-201 C22,-199 30,-186 25,-170 C24,-160 22,-154 20,-152 C20,-166 12,-178 0,-178 C-10,-178 -16,-170 -18,-160 C-20,-162 -22,-166 -22,-170 Z'
    s += F(hair, 0.88) + H(hair, 'h2', 0.6)
    s += G(L('M-14,-196 c-6,-2 -10,2 -12,6 M4,-202 c4,-6 10,-6 14,-2 M18,-196 c6,0 10,4 10,10', 1.2))
  }
  return `<g transform="${tr}">${s}</g>`
}

/** flamenco dancer, origin between the feet, ~330 units tall. opts: dress, fan, shawl, dots, pose */
export function dancer (tr, o = {}) {
  const dress = o.dress || C.red
  let s = ''
  const skirt = 'M-18,-176 C-30,-140 -44,-110 -54,-72 C-70,-50 -92,-26 -100,-6 C-60,8 50,10 104,-8 C92,-28 70,-52 56,-74 C44,-112 32,-140 18,-176 Z'
  s += W(skirt, dress, 0.8)
  s += S('M8,-176 C24,-140 38,-110 48,-74 C62,-52 86,-28 98,-8 C70,0 50,4 30,6 C40,-30 30,-110 8,-176 Z', 0.3)
  s += G(L(skirt, 2.2) + L(wave(-86, 92, -38, 6, 15), 1.6) + L(wave(-96, 100, -14, 5, 13), 1.4) + L(wave(-58, 56, -74, 5, 14), 1.3) +
    L('M-6,-170 C-12,-130 -22,-80 -30,0 M8,-170 C16,-120 26,-70 40,-2 M-2,-100 C-6,-60 -8,-30 -8,0', 1, 'opacity=".55"'))
  if (o.dots) s += H(skirt, 'dots', 0.45)
  const torso = 'M-20,-248 C-28,-222 -24,-196 -18,-176 L18,-176 C26,-196 30,-222 22,-248 C10,-256 -8,-256 -20,-248 Z'
  s += W(torso, dress, 0.85) + S('M6,-250 C18,-246 26,-222 20,-196 C18,-186 16,-180 14,-176 L4,-176 C10,-200 12,-230 6,-250 Z', 0.3)
  s += G(L(torso, 2.2) + L('M-12,-250 C-4,-238 6,-238 14,-250', 1.4))
  if (o.shawl) {
    s += W('M-26,-244 C-12,-212 12,-212 28,-242 C18,-226 6,-220 0,-220 C-8,-220 -18,-228 -26,-244 Z', C.butter, 0.9)
    s += G(L('M-24,-240 C-10,-214 10,-214 26,-238', 1.6) + Array.from({ length: 9 }, (_, i) => L(`M${-20 + i * 5},${-226 + Math.abs(i - 4) * 2} l${(i - 4) * 0.6},18`, 0.9)).join(''))
  }
  if (o.pose === 'stir') {
    s += limb([[-18, -244, 6], [-42, -232, 5.5], [-62, -220, 5], [-78, -208, 4.5]], C.skin)
    s += hand(-80, -208, 150, 0.7, { n: 4, curl: true })
    s += limb([[20, -244, 6], [34, -226, 5.5], [32, -206, 5], [20, -194, 4.5]], C.skin)
  } else if (o.pose === 'sing') {
    s += limb([[-18, -244, 6], [-40, -244, 5.5], [-56, -258, 5], [-66, -278, 4.5]], C.skin)
    s += hand(-66, -280, -110, 0.7, { n: 4, spread: 16 })
    s += limb([[20, -244, 6], [30, -228, 5.5], [22, -216, 5], [8, -218, 4.5]], C.skin)
    s += hand(6, -218, 180, 0.6, { n: 4, spread: 8 })
  } else {
    s += limb([[-18, -244, 6], [-44, -258, 5.5], [-56, -290, 5], [-42, -328, 4.2]], C.skin)
    s += hand(-42, -330, -70, 0.7, { n: 4, spread: 18, curl: true })
    s += limb([[20, -244, 6], [48, -252, 5.5], [64, -280, 5], [58, -316, 4.2]], C.skin)
    s += hand(58, -318, -95, 0.7, { n: 4, spread: 18 })
  }
  if (o.fan) s += W('M56,-326 L28,-376 C48,-390 72,-392 92,-380 Z', C.butter, 0.9) + G(L('M56,-326 L28,-376 C48,-390 72,-392 92,-380 Z', 1.6) + L('M56,-326 L42,-384 M56,-326 L58,-390 M56,-326 L76,-388', 0.9)) + W('M40,-372 q8,-8 16,0', C.red, 0.8)
  s += limb([[0, -250, 5], [2, -262, 4.5]], C.skin, { w: 1.6 })
  s += `<g transform="translate(3,-282) scale(-.62,.62)">${face({ liner: true, lips: true, brow: true, smile: o.smile !== false, skin: C.skin })}</g>`
  const hair = 'M-14,-286 C-18,-304 -4,-312 8,-309 C20,-306 24,-296 20,-286 C14,-298 0,-300 -6,-292 C-10,-290 -12,-288 -14,-286 Z'
  s += F(hair, 0.92) + `<circle cx="-16" cy="-294" r="10" fill="${INK}"/>` + H('M-26,-294 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0', 'h2', 0.4)
  s += carnation(14, -306, 7)
  s += F('M-10,4 l-14,0 c-4,0 -4,-6 0,-6 l14,0 z M14,2 l14,0 c4,0 4,-6 0,-6 l-14,0 z', 0.9)
  return `<g transform="${tr}">${s}</g>`
}

/** standing figure, origin at feet, ~205 tall. o: coat, hat, case, knife, shadow, back */
export function stander (tr, o = {}) {
  const coat = o.coat || C.night
  const skin = o.shadow ? '#b9a9b8' : C.skin
  let s = ''
  s += S('M-34,4 C-20,-4 30,-4 44,4 C30,12 -20,12 -34,4 Z', 0.4)
  s += limb([[-10, -86, 11], [-12, -44, 9], [-13, -4, 7.5]], o.trousers || coat, { w: 2 })
  s += limb([[10, -86, 11], [12, -44, 9], [14, -4, 7.5]], o.trousers || coat, { w: 2 })
  s += F('M-22,0 h16 l2,-6 h-14 c-4,0 -6,3 -4,6 z M8,0 h16 c2,-3 0,-6 -4,-6 h-14 z', 0.9)
  const torso = 'M-26,-150 C-32,-120 -30,-96 -26,-80 L26,-80 C30,-96 32,-120 26,-150 C12,-160 -12,-160 -26,-150 Z'
  s += W(torso, coat, 0.8) + S('M6,-156 C22,-150 30,-126 28,-100 L26,-80 L10,-80 C14,-110 14,-140 6,-156 Z', 0.3)
  s += G(L(torso, 2.2) + (o.back ? L('M0,-150 L0,-84', 1, 'opacity=".6"') : L('M-8,-154 L0,-132 L8,-154 M0,-132 L0,-82', 1.3)))
  if (o.shade) s += H(torso, 'h1', 0.45)
  s += limb([[-26, -146, 8], [-34, -118, 7], [-36, -92, 6]], coat, { w: 2 })
  s += limb([[26, -146, 8], [34, -118, 7], [o.case ? 30 : 36, -92, 6]], coat, { w: 2 })
  s += hand(-36, -90, 95, 0.55, { n: 4, spread: 8, curl: true }) + hand(o.case ? 30 : 36, -90, 85, 0.55, { n: 4, spread: 8, curl: true })
  s += limb([[0, -156, 5.5], [0, -166, 5]], skin, { w: 1.6 })
  if (o.back) {
    s += `<ellipse cx="0" cy="-182" rx="15" ry="18" fill="${skin}" opacity=".8" filter="url(#__wash)"/>`
    s += F('M-15,-186 C-16,-202 -2,-206 6,-204 C18,-200 18,-188 15,-176 C10,-172 -10,-172 -15,-176 Z', 0.88) + H('M-15,-186 C-16,-202 -2,-206 6,-204 C18,-200 18,-188 15,-176 Z', 'h2', 0.6)
  } else {
    s += `<g transform="translate(0,-183) scale(.55)">${face({ skin, brow: true, stubble: o.stubble })}</g>`
    if (o.hat) s += F('M-16,-198 C-14,-214 18,-216 20,-198 Z M-26,-198 C-10,-193 14,-193 28,-198 C18,-203 -14,-203 -26,-198 Z', 0.92)
    else s += F('M-16,-188 C-18,-204 -2,-210 8,-207 C20,-204 20,-194 17,-188 C12,-198 -4,-200 -16,-188 Z', 0.88)
  }
  if (o.case) {
    const cs = 'M30,-96 C50,-104 60,-76 56,-46 C54,-20 46,4 30,8 C20,4 18,-26 22,-56 C24,-78 22,-92 30,-96 Z'
    s += W(cs, C.brown, 0.85) + S('M42,-96 C56,-80 58,-40 50,-10 C46,0 40,6 34,8 C44,-20 48,-60 42,-96 Z', 0.35)
    s += G(L(cs, 2) + L('M32,-98 L38,-140 L46,-140 L40,-98', 1.8))
  }
  if (o.knife) s += G(L('M-36,-90 l-6,-14', 2.4) + L('M-42,-104 l-4,-14', 1.2, 'stroke="#ddd"'))
  return `<g transform="${tr}">${s}</g>`
}

/** horse, side view facing right, origin on the ground under the barrel. o: rear, color, saddle */
export function horse (tr, o = {}) {
  const col = o.color || C.brown
  let s = ''
  const farFront = o.rear ? [[70, -96, 10], [96, -104, 8], [110, -86, 6], [118, -74, 5]] : [[62, -92, 10], [60, -52, 7], [58, -12, 5.5], [62, 0, 6]]
  const farHind = [[-74, -96, 15], [-90, -60, 9], [-82, -14, 5.5], [-78, 0, 6]]
  s += limb(farFront, '#8f6a52', { w: 1.8 }) + limb(farHind, '#8f6a52', { w: 1.8 })
  const body = 'M-100,-118 C-110,-142 -86,-160 -50,-156 C-10,-152 40,-158 70,-156 C96,-152 108,-132 100,-108 C94,-92 80,-84 60,-84 C20,-78 -30,-78 -66,-84 C-88,-88 -100,-100 -100,-118 Z'
  s += W(body, col, 0.82)
  s += S('M-90,-96 C-50,-80 30,-80 80,-90 C90,-96 96,-104 98,-112 C60,-98 -20,-96 -92,-110 Z', 0.38)
  s += H('M-66,-86 C-30,-80 20,-80 60,-86 C70,-90 76,-94 80,-98 C40,-92 -20,-92 -70,-96 Z', 'h1', 0.4)
  const neck = 'M60,-150 C70,-178 88,-204 112,-222 C120,-230 132,-234 142,-230 C152,-224 162,-208 172,-192 C180,-180 188,-170 186,-160 C184,-150 172,-148 164,-152 C156,-156 148,-160 140,-162 C132,-164 126,-168 122,-174 C114,-154 106,-130 100,-108 Z'
  s += W(neck, col, 0.82) + S('M100,-110 C108,-130 116,-152 122,-174 C132,-166 150,-160 164,-152 C140,-150 120,-130 110,-100 Z', 0.35)
  const nearFront = o.rear ? [[84, -100, 11], [106, -116, 8], [122, -100, 6], [126, -86, 5]] : [[80, -96, 11], [84, -52, 7.5], [86, -12, 5.5], [92, 0, 6]]
  const nearHind = [[-86, -104, 17], [-100, -66, 10], [-98, -40, 7], [-94, -12, 5.5], [-90, 0, 6]]
  s += limb(nearFront, col, { w: 2 }) + limb(nearHind, col, { w: 2 })
  s += F(o.rear ? 'M120,-84 l10,4 l-4,8 l-10,-4 z' : 'M86,0 h14 l-2,-8 h-10 z', 0.9) + F('M-96,0 h14 l-2,-8 h-10 z M-84,0 h14 l-2,-8 h-10 z', 0.9)
  s += G(
    L(body, 2.4) + L(neck, 2.4) +
    L('M124,-228 L126,-248 L138,-232', 1.8) + `<circle cx="140" cy="-212" r="2.8" fill="${INK}"/>` + L('M180,-168 q-4,4 0,8', 1.4) + L('M124,-176 C134,-190 150,-196 160,-186', 1, 'opacity=".6"') +
    L('M64,-152 C80,-180 100,-206 124,-228 M70,-156 c-4,10 -10,16 -16,18 M82,-172 c-6,10 -12,14 -18,14 M94,-190 c-6,8 -12,12 -18,12 M108,-206 c-4,8 -10,12 -16,12 M120,-220 c-2,6 -6,10 -12,12', 1.8) +
    L('M-104,-132 C-130,-122 -138,-80 -126,-40 M-102,-128 C-124,-112 -128,-76 -118,-50 M-100,-124 C-114,-104 -116,-80 -110,-62', 1.8) +
    L('M-64,-150 C-70,-130 -84,-118 -96,-112 M60,-150 C64,-130 70,-112 80,-100', 1, 'opacity=".55"')
  )
  if (o.saddle) s += W('M-20,-156 C-10,-170 20,-170 30,-156 C20,-150 -10,-150 -20,-156 Z', C.red, 0.85) + G(L('M-20,-156 C-10,-170 20,-170 30,-156 M4,-152 v40', 1.6))
  return `<g transform="${tr}">${s}</g>`
}

/** a carnation */
export function carnation (x, y, r = 10) {
  let s = Wc(x, y, r, C.red, 0.95) + Wc(x - r * 0.3, y - r * 0.3, r * 0.5, C.rose, 0.8)
  let p = ''
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    p += L(`M${(x + Math.cos(a) * r * 0.3).toFixed(1)},${(y + Math.sin(a) * r * 0.3).toFixed(1)} l${(Math.cos(a) * r * 0.7).toFixed(1)},${(Math.sin(a) * r * 0.7).toFixed(1)}`, 0.8)
  }
  s += G(p + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="3 2"/>`)
  return s
}

// ── procedural ink texture ───────────────────────────────────
let clipN = 0
/** deterministic pseudo random */
export function rng (seed = 1) {
  let t = seed >>> 0
  return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296 }
}
/** parallel hatching clipped to a shape: d = clip shape, ang in degrees, gap px */
export function hatch (d, ang = 40, gap = 4, w = 0.8, op = 0.6, box = [0, 0, 800, 500]) {
  const id = `__c${clipN++}`
  const [x0, y0, x1, y1] = box
  const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2
  const R = Math.hypot(x1 - x0, y1 - y0) / 2
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a); const uy = Math.sin(a)
  let lines = ''
  const rnd = rng(Math.round(ang * 13 + gap * 7))
  for (let t = -R; t <= R; t += gap) {
    const px = cx - uy * t; const py = cy + ux * t
    const j = (rnd() - 0.5) * gap * 0.5
    lines += `M${(px - ux * R + j).toFixed(1)},${(py - uy * R).toFixed(1)} L${(px + ux * R).toFixed(1)},${(py + uy * R + j).toFixed(1)} `
  }
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" opacity="${op}"><path d="${lines}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/></g>`
}
/** hair strands following a spine of points [[x,y],...]; spread = half width at each point (number or array) */
export function strands (spine, n = 20, spread = 20, w = 1, seed = 3, op = 0.9) {
  const rnd = rng(seed)
  let d = ''
  for (let k = 0; k < n; k++) {
    const off = (k / (n - 1) - 0.5) * 2
    const jit = (rnd() - 0.5) * 0.35
    const pts = spine.map(([x, y], i) => {
      const a = spine[Math.max(0, i - 1)]; const b = spine[Math.min(spine.length - 1, i + 1)]
      let dx = b[0] - a[0]; let dy = b[1] - a[1]
      const len = Math.hypot(dx, dy) || 1
      dx /= len; dy /= len
      const sp = Array.isArray(spread) ? spread[i] : spread
      const o = (off + jit) * sp + (rnd() - 0.5) * 3
      return [x - dy * o, y + dx * o]
    })
    const start = Math.floor(rnd() * 2)
    d += `M${pts[start][0].toFixed(1)},${pts[start][1].toFixed(1)}`
    for (let i = start + 1; i < pts.length; i++) {
      const p = pts[i - 1]; const q = pts[i]
      d += ` Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)},${((p[1] + q[1]) / 2).toFixed(1)}`
    }
    const last = pts[pts.length - 1]
    d += ` L${last[0].toFixed(1)},${last[1].toFixed(1)} `
  }
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" opacity="${op}" filter="url(#__ink)"/>`
}

// ── v2: layers, animation wrappers and silhouettes ───────────
/** parallax layer: depth 0 (far, still) … 1 (near, moves most) */
export const layer = (d, inner) => `<g class="ly" style="--d:${d}">${inner}</g>`
/** animated group: cls = ia-* class, delay in s */
export const A = (cls, inner, delay = 0, extra = '') => `<g class="${cls}" style="animation-delay:${delay}s;${extra}">${inner}</g>`
/** soft light glow */
export const glow = (cx, cy, r, col, op = 0.7) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity="${op}" filter="url(#__soft)"/>`
/** big wash rectangle (overscanned so parallax never shows an edge) */
export const sky = (top, bottom, y2 = 520, id = 'g') => `<linearGradient id="__${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><rect x="-60" y="-40" width="920" height="${y2 + 40}" fill="url(#__${id})"/>`

/** silhouette builder: returns paths filled with col; draw it twice for a coloured rim light */
function silPaths (parts, col) {
  return parts.map(p => typeof p === 'string' ? `<path d="${p}" fill="${col}"/>` : p.raw).join('')
}
export function rimmed (parts, rim, dx = -2.4, dy = -1.6, tr = '') {
  return `<g ${tr ? `transform="${tr}"` : ''}><g transform="translate(${dx},${dy})" opacity=".95">${silPaths(parts, rim)}</g><g filter="url(#__ink)">${silPaths(parts, INK)}</g></g>`
}
const ell = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`
export const ellipse = ell

/** seated guitarist in silhouette (frontal), origin at the seat */
export function silGuitarist (o = {}) {
  const P = []
  P.push('M-44,4 h88 v5 h-88 z M-40,8 L-46,96 l5,0 L-35,8 Z M40,8 L46,96 l-5,0 L35,8 Z')
  P.push(limbPath([[18, -6, 15], [52, 10, 14], [64, 26, 11], [68, 64, 9], [72, 96, 8]]))
  P.push(limbPath([[-20, -6, 16], [-52, -12, 14], [-74, -10, 12], [-70, 30, 9], [-62, 70, 8], [-60, 92, 7]]))
  P.push('M-70,96 h26 c5,0 6,10 0,10 h-28 c-6,0 -6,-10 2,-10 z M64,100 h24 c6,0 6,10 0,10 h-26 c-6,0 -6,-10 2,-10 z')
  P.push('M-42,-118 C-50,-90 -48,-40 -36,-6 L32,-6 C44,-40 48,-90 42,-118 C24,-130 -24,-130 -42,-118 Z')
  P.push(limbPath([[0, -124, 9], [1, -140, 8]]))
  P.push(ell(3, -162, 22, 27))
  if (o.cap) P.push('M-26,-176 C-24,-198 -2,-206 14,-202 C30,-198 36,-186 34,-174 C20,-180 -12,-180 -26,-176 Z M-30,-176 C-12,-170 22,-170 38,-174 L38,-170 C20,-166 -12,-166 -30,-172 Z')
  else P.push('M-22,-170 C-30,-196 -8,-206 8,-203 C26,-200 32,-186 26,-168 C22,-178 10,-186 -2,-184 C-12,-182 -18,-176 -22,-170 Z M-4,-202 c4,-8 12,-10 18,-6 M14,-200 c8,-4 14,0 16,6')
  // guitar on the thigh, rotated
  P.push({ raw: `<g transform="translate(-26,-40) rotate(56) scale(.5)"><path d="M0,-70 C28,-71 41,-56 39,-38 C37,-22 27,-15 30,0 C33,18 58,27 57,59 C55,93 27,105 0,105 C-27,105 -55,93 -57,59 C-58,27 -33,18 -30,0 C-27,-15 -37,-22 -39,-38 C-41,-56 -28,-71 0,-70 Z M-8,-68 L-7,-252 L7,-252 L8,-68 Z M-12,-252 L-14,-304 L14,-304 L12,-252 Z" fill="currentColor"/></g>` })
  P.push(limbPath([[-40, -114, 10], [-58, -92, 9], [-62, -66, 8], [-46, -50, 7], [-28, -44, 6], [-20, -42, 4]]))
  P.push(limbPath([[40, -114, 10], [56, -96, 9], [62, -74, 8], [54, -74, 7], [44, -82, 5.5], [40, -88, 4]]))
  return P
}

/** flamenco dancer in silhouette, arms up; origin between the feet */
export function silDancer (o = {}) {
  const P = []
  P.push('M-18,-176 C-30,-140 -44,-110 -54,-72 C-70,-50 -92,-26 -104,-6 C-80,6 -40,2 -20,6 C10,10 60,10 108,-8 C94,-28 72,-52 56,-74 C44,-112 32,-140 18,-176 Z')
  P.push('M-20,-248 C-28,-222 -24,-196 -18,-176 L18,-176 C26,-196 30,-222 22,-248 C10,-256 -8,-256 -20,-248 Z')
  if (o.pose === 'sing') {
    P.push(limbPath([[-18, -244, 6], [-40, -244, 5.5], [-58, -260, 5], [-70, -282, 4], [-74, -292, 2.6]]))
    P.push(limbPath([[20, -244, 6], [30, -228, 5.5], [22, -216, 5], [8, -218, 4], [2, -220, 2.8]]))
  } else {
    P.push(limbPath([[-18, -244, 6], [-44, -258, 5.5], [-56, -290, 5], [-44, -326, 4], [-36, -336, 2.6]]))
    P.push(limbPath([[20, -244, 6], [48, -252, 5.5], [64, -280, 5], [58, -316, 4], [50, -328, 2.6]]))
  }
  P.push(limbPath([[0, -250, 5], [2, -264, 4.5]]))
  P.push('M-12,-282 C-14,-300 -4,-308 6,-307 C18,-305 22,-294 19,-280 C17,-268 10,-262 3,-262 C-5,-262 -11,-270 -12,-282 Z M19,-286 l6,5 l-6,2 Z')
  P.push(ell(-14, -294, 11, 10))
  return P
}

/** standing figure in silhouette; origin at the feet. o: hat, case, skirt (long dress), shawl, back */
export function silStander (o = {}) {
  const P = []
  if (o.skirt) {
    P.push('M-16,-96 C-26,-60 -34,-30 -40,0 C-14,6 14,6 40,0 C34,-30 26,-60 16,-96 Z')
  } else {
    P.push(limbPath([[-10, -88, 11], [-12, -44, 9], [-13, -4, 7.5]]))
    P.push(limbPath([[10, -88, 11], [12, -44, 9], [14, -4, 7.5]]))
    P.push('M-24,0 h18 l1,-7 h-15 c-4,0 -6,3 -4,7 z M8,0 h18 c2,-4 0,-7 -4,-7 h-15 z')
  }
  P.push(o.skirt ? 'M-20,-148 C-26,-124 -22,-108 -16,-94 L16,-94 C22,-108 26,-124 20,-148 C8,-156 -8,-156 -20,-148 Z' : 'M-26,-150 C-32,-120 -30,-96 -26,-80 L26,-80 C30,-96 32,-120 26,-150 C12,-160 -12,-160 -26,-150 Z')
  if (o.shawl) P.push('M-26,-146 C-34,-120 -30,-104 -18,-96 C-6,-110 6,-110 18,-96 C30,-104 34,-120 26,-146 C12,-128 -12,-128 -26,-146 Z')
  P.push(limbPath([[o.skirt ? -20 : -26, -146, 7.5], [-32, -118, 6.5], [-34, -92, 5.5], [-34, -82, 3.5]]))
  P.push(limbPath([[o.skirt ? 20 : 26, -146, 7.5], [32, -118, 6.5], [o.case ? 30 : 34, -92, 5.5], [o.case ? 30 : 34, -82, 3.5]]))
  P.push(limbPath([[0, -156, 5.5], [0, -168, 5]]))
  P.push(ell(0, -183, 15, 18))
  if (o.hat) P.push('M-16,-196 C-14,-214 18,-216 20,-196 Z M-28,-196 C-10,-191 14,-191 30,-196 L30,-193 C14,-188 -10,-188 -28,-193 Z')
  if (o.bun) P.push(ell(-14, -192, 9, 8))
  if (o.case) P.push('M30,-96 C50,-104 60,-76 56,-46 C54,-20 46,4 30,8 C20,4 18,-26 22,-56 C24,-78 22,-92 30,-96 Z M32,-98 L38,-142 L46,-142 L40,-98 Z')
  return P
}

/** horse in silhouette (side view, facing right); origin on the ground */
export function silHorse (o = {}) {
  const P = []
  P.push('M-100,-118 C-110,-142 -86,-160 -50,-156 C-10,-152 40,-158 70,-156 C96,-152 108,-132 100,-108 C94,-92 80,-84 60,-84 C20,-78 -30,-78 -66,-84 C-88,-88 -100,-100 -100,-118 Z')
  P.push('M60,-150 C70,-178 88,-204 112,-222 C120,-230 132,-234 142,-230 C152,-224 162,-208 172,-192 C180,-180 188,-170 186,-160 C184,-150 172,-148 164,-152 C156,-156 148,-160 140,-162 C132,-164 126,-168 122,-174 C114,-154 106,-130 100,-108 Z')
  P.push('M124,-226 L128,-248 L138,-230 Z')
  const front = o.rear
    ? [[[84, -100, 11], [106, -116, 8], [122, -100, 6], [128, -84, 5]], [[70, -96, 10], [96, -104, 8], [110, -86, 6], [118, -72, 5]]]
    : o.walk
      ? [[[80, -96, 11], [92, -56, 7.5], [98, -18, 5.5], [104, 0, 6]], [[62, -92, 10], [58, -52, 7], [54, -12, 5.5], [56, 0, 6]]]
      : [[[80, -96, 11], [84, -52, 7.5], [86, -12, 5.5], [92, 0, 6]], [[62, -92, 10], [60, -52, 7], [58, -12, 5.5], [62, 0, 6]]]
  for (const l of front) P.push(limbPath(l))
  P.push(limbPath([[-86, -104, 17], [-100, -66, 10], [-98, -40, 7], [-94, -12, 5.5], [-90, 0, 6]]))
  P.push(limbPath([[-74, -96, 15], [-84, -60, 9], [-76, -14, 5.5], [-72, 0, 6]]))
  // tail and mane as strokes (raw)
  P.push({ raw: `<path d="M-104,-132 C-132,-120 -140,-78 -128,-36 M-102,-128 C-124,-110 -130,-74 -120,-46 M-100,-124 C-116,-104 -118,-80 -112,-60" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M64,-152 C80,-180 100,-206 124,-228 M70,-156 c-6,10 -12,16 -20,18 M84,-174 c-8,10 -14,14 -22,14 M98,-192 c-8,8 -14,12 -22,12 M110,-208 c-6,8 -12,12 -20,12" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>` })
  return P
}
/** paint silhouette parts with a colour (also used for currentColor raws) */
export function sil (parts, col = INK, tr = '', filter = true) {
  return `<g ${tr ? `transform="${tr}"` : ''} style="color:${col}" ${filter ? 'filter="url(#__ink)"' : ''}>${silPaths(parts, col)}</g>`
}
/** silhouette with a pastel rim light on one side */
export function silRim (parts, rim, tr = '', dx = -2.6, dy = -1.8) {
  return `<g ${tr ? `transform="${tr}"` : ''}><g transform="translate(${dx},${dy})" style="color:${rim}" opacity=".95">${silPaths(parts, rim)}</g><g style="color:${INK}" filter="url(#__ink)">${silPaths(parts, INK)}</g></g>`
}
