<template>
  <div class="map-wrap">
    <svg viewBox="0 0 1000 700" class="map" role="img" :aria-label="$t('map.title')" v-html="base + dynamic" @click="onClick" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { LOCATIONS, SEVILLA } from 'src/content/structure'
import { useContent } from 'src/content'
import { defs } from './ink/parts'
import { W, Wc, L, G, H, C, finish, wave } from './ink/parts'

const props = defineProps({
  visited: { type: Array, default: () => [] },
  current: { type: String, default: '' },
  hub: { type: Array, default: () => [] }, // [{loc, done}]
  selected: { type: String, default: '' }
})
const emit = defineEmits(['pick'])
const content = useContent()
const uid = 'map' + Math.random().toString(36).slice(2, 6)

// the static ink map, drawn once
const base = computed(() => {
  let s = defs()
  s += '<rect width="1000" height="700" fill="#fffdf8"/>'
  // sea (Atlantic + Mediterranean)
  s += W('M0,420 C120,430 200,470 250,520 C300,560 360,600 420,610 C500,620 560,600 620,590 C700,575 780,560 860,540 C920,525 960,520 1000,515 V700 H0 Z', C.sky, 0.65)
  for (let i = 0; i < 6; i++) s += G(L(wave(40 + i * 60, 960 - i * 40, 620 + i * 14, 3, 20), 1, 'opacity=".45"'))
  // land of Andalusia
  const land = 'M0,90 C160,70 360,80 560,70 C720,64 860,90 1000,110 V515 C960,520 920,525 860,540 C780,560 700,575 620,590 C560,600 500,620 420,610 C360,600 300,560 250,520 C200,470 120,430 0,420 Z'
  s += W(land, C.sand, 0.85)
  // mountains (Sierra Morena north, Béticas south-east)
  for (const [x, y, k] of [[420, 110, 1], [500, 96, 1.2], [600, 110, 1], [700, 120, 1.1], [620, 420, 1.3], [700, 400, 1.2], [780, 420, 1.4], [520, 470, 1], [460, 500, 1.1]]) {
    s += W(`M${x - 40 * k},${y + 20} L${x},${y - 26 * k} L${x + 40 * k},${y + 20} Z`, C.lav, 0.6)
    s += G(L(`M${x - 40 * k},${y + 20} L${x},${y - 26 * k} L${x + 40 * k},${y + 20} M${x},${y - 26 * k} l-8,30 M${x + 6},${y - 20 * k} l10,26`, 1.3))
  }
  // olive groves (dots)
  for (let i = 0; i < 90; i++) { const x = 320 + (i * 97) % 560; const y = 220 + (i * 53) % 200; s += `<circle cx="${x}" cy="${y}" r="3" fill="${C.green}" opacity=".7"/>` }
  // Guadalquivir river
  s += G(L('M960,180 C860,200 760,190 680,230 C600,270 520,250 440,280 C380,300 340,300 320,340 C300,380 280,420 250,470', 4, `stroke="${C.blue}"`) + L('M960,180 C860,200 760,190 680,230 C600,270 520,250 440,280 C380,300 340,300 320,340 C300,380 280,420 250,470', 1.2))
  s += G(L('M0,420 C120,430 200,470 250,520 C300,560 360,600 420,610 C500,620 560,600 620,590 C700,575 780,560 860,540 C920,525 960,520 1000,515', 2))
  // decorative cities
  for (const [x, y, n] of [[560, 230, 'Córdoba'], [760, 380, 'Granada'], [260, 530, 'Cádiz'], [470, 520, 'Ronda']]) {
    s += `<circle cx="${x}" cy="${y}" r="5" fill="#2a2230"/><text x="${x + 9}" y="${y + 4}" class="city">${n}</text>`
  }
  // the route: Málaga → Antequera → Sevilla
  s += G(L('M640,560 C620,520 590,470 560,440 C520,400 460,360 400,330 C380,320 360,300 340,290', 2.6, 'stroke-dasharray="2 9"'))
  // Sevilla city + zoom circle
  s += `<circle cx="${SEVILLA.x}" cy="${SEVILLA.y}" r="9" fill="${C.red}" stroke="#2a2230" stroke-width="2"/>`
  s += `<text x="${SEVILLA.x - 60}" y="${SEVILLA.y - 16}" class="city big">Sevilla</text>`
  const z = SEVILLA.zoom
  s += G(L(`M${SEVILLA.x + 9},${SEVILLA.y - 4} L${z.x - z.r * 0.95},${z.y + z.r * 0.3}`, 1.2, 'stroke-dasharray="4 4"'))
  s += `<circle cx="${z.x}" cy="${z.y}" r="${z.r}" fill="#fffaf2" stroke="#2a2230" stroke-width="2.4"/>`
  s += Wc(z.x, z.y, z.r - 6, C.peach, 0.35)
  // river inside the zoom
  s += G(L(`M${z.x + 20},${z.y - z.r} C${z.x + 10},${z.y - 40} ${z.x + 40},${z.y} ${z.x + 30},${z.y + 40} C${z.x + 20},${z.y + 80} ${z.x - 10},${z.y + 100} ${z.x - 20},${z.y + z.r}`, 14, `stroke="${C.sky}"`) + L(`M${z.x + 20},${z.y - z.r} C${z.x + 10},${z.y - 40} ${z.x + 40},${z.y} ${z.x + 30},${z.y + 40} C${z.x + 20},${z.y + 80} ${z.x - 10},${z.y + 100} ${z.x - 20},${z.y + z.r}`, 1))
  s += `<text x="${z.x - 40}" y="${z.y - z.r - 12}" class="city big">Sevilla · Triana</text>`
  // Delta inset
  s += '<rect x="18" y="520" width="220" height="160" rx="14" fill="#fffaf2" stroke="#2a2230" stroke-width="2"/>'
  s += W('M30,640 C80,600 120,620 150,580 C180,540 210,560 228,532 V670 H30 Z', C.mint, 0.6)
  s += G(L('M60,530 C90,570 70,610 110,640 C140,662 150,676 170,680', 6, `stroke="${C.sky}"`) + L('M60,530 C90,570 70,610 110,640 C140,662 150,676 170,680', 1))
  s += '<text x="30" y="545" class="city">Mississippi</text>'
  // compass rose
  s += G(L('M930,620 l0,-50 M905,595 l50,0 M930,570 l-6,14 h12 z', 1.6)) + '<text x="925" y="563" class="city">N</text>'
  s += finish(1000, 700)
  return s.replaceAll('__', uid + '_')
})

const dynamic = computed(() => {
  let s = ''
  const c = content.value
  for (const l of LOCATIONS) {
    const vis = props.visited.includes(l.id)
    const hubOpt = props.hub.find(h => h.loc === l.id)
    const cur = props.current === l.id
    const sel = props.selected === l.id
    const r = l.city ? 11 : 13
    const fill = hubOpt ? (hubOpt.done ? '#bfe6d2' : '#fae6a6') : vis ? '#f4b3c2' : '#ece4ea'
    s += `<g class="loc ${vis || hubOpt ? 'known' : 'unknown'} ${cur ? 'cur' : ''} ${sel ? 'sel' : ''} ${hubOpt && !hubOpt.done ? 'hubopt' : ''}" data-loc="${l.id}" tabindex="0">`
    if (cur) s += `<circle cx="${l.x}" cy="${l.y}" r="${r + 10}" class="pulse"/>`
    s += `<circle cx="${l.x}" cy="${l.y}" r="${r + 14}" fill="transparent"/>`
    s += `<circle class="pin" cx="${l.x}" cy="${l.y}" r="${r}" fill="${fill}" stroke="#2a2230" stroke-width="2.2"/>`
    s += `<text x="${l.x}" y="${l.y + 4}" text-anchor="middle" class="q">${vis || hubOpt ? '' : '?'}</text>`
    if (vis || hubOpt) s += `<text x="${l.x}" y="${l.y + r + 15}" text-anchor="middle" class="lname">${esc(c.locations[l.id]?.name || l.id)}</text>`
    s += '</g>'
  }
  return s
})
function esc (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') }
function onClick (e) {
  const g = e.target.closest?.('[data-loc]')
  if (g) emit('pick', g.getAttribute('data-loc'))
}
</script>

<style lang="scss">
.map-wrap { border-radius: 22px; overflow: hidden; box-shadow: var(--shadow); background: #fffdf8; }
.map { display: block; width: 100%; height: auto; }
.map .city { font: 700 15px 'Cormorant Garamond', serif; fill: #2a2230; }
.map .city.big { font-size: 20px; }
.map .loc { cursor: pointer; }
.map .loc .lname { font: 700 12.5px 'Alegreya', serif; fill: #2a2230; paint-order: stroke; stroke: #fffdf8; stroke-width: 4px; }
.map .loc .q { font: 700 12px 'Alegreya', serif; fill: #8a7d88; }
.map .loc.unknown { opacity: .65; }
.map .loc:hover .pin, .map .loc.sel .pin { stroke-width: 3.6; }
.map .loc.hubopt .pin { animation: bob 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.map .pulse { fill: #d8647a; opacity: .35; animation: pulse 1.8s ease-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes pulse { 0% { transform: scale(.6); opacity: .55; } 100% { transform: scale(1.6); opacity: 0; } }
@keyframes bob { 50% { transform: scale(1.18); } }
</style>
