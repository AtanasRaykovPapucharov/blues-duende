// A flamenco dancer in 3D, built as an ink silhouette with a coloured rim of light.
// Three poses taken from classic silhouettes: one arm high over the head and the other on the hip,
// one arm bent by the face and the other holding the skirt, and both arms open wide.
// She sways, turns (vuelta), her bata swirls and lifts with the spin, and she stamps on the accents.
import {
  Group, Mesh, Object3D, LatheGeometry, CylinderGeometry, SphereGeometry, BoxGeometry, TorusGeometry, ConeGeometry,
  MeshStandardMaterial, MeshBasicMaterial, Vector2, Color, BackSide, FrontSide
} from 'three'

const INK = 0x221c28

/** ink material with a fresnel rim of coloured light */
export function inkMaterial (rim = 0xf4b3c2, color = INK, strength = 1.1, side = FrontSide) {
  const m = new MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, side })
  m.userData.rim = new Color(rim)
  m.onBeforeCompile = (sh) => {
    sh.uniforms.rimColor = { value: m.userData.rim }
    sh.uniforms.rimStrength = { value: strength }
    m.userData.shader = sh
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 rimColor;\nuniform float rimStrength;')
      .replace('#include <dithering_fragment>', `
        float rimF = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        gl_FragColor.rgb += rimColor * pow(rimF, 2.6) * rimStrength;
        #include <dithering_fragment>`)
  }
  return m
}

function limb (len, r1, r2, mat) {
  const g = new CylinderGeometry(r2, r1, len, 12, 1)
  g.translate(0, -len / 2, 0)
  const m = new Mesh(g, mat)
  return m
}
function joint (parent, x, y, z) {
  const j = new Object3D()
  j.position.set(x, y, z)
  parent.add(j)
  return j
}

// ── poses (Euler x, y, z in radians). L = the arm on the viewer's right, R = on the viewer's left ──
const POSES = {
  // silhouette 1: one arm high above the head, the other on the hip, the back arched
  A: {
    root: [0, 0, 0.05], spine: [-0.14, 0.1, -0.12], neck: [0.05, 0, 0.1], head: [-0.1, -0.35, 0.18],
    shL: [-0.15, 0, 2.6], elL: [0, 0, 0.55], wrL: [0, 0.3, 0.7],
    shR: [0.25, 0.3, -0.8], elR: [0, -0.2, 1.45], wrR: [0, 0, 0.5]
  },
  // silhouette 2: one arm bent by the face, the other down, holding the skirt
  B: {
    root: [0, 0, -0.04], spine: [-0.08, -0.15, 0.1], neck: [0, 0, -0.05], head: [0, 0.35, -0.1],
    shL: [-0.25, 0, 2.05], elL: [0, 0.2, 1.35], wrL: [0, 0, 0.6],
    shR: [-0.1, 0, -0.45], elR: [0, 0, -0.35], wrR: [0, 0, -0.5]
  },
  // silhouette 3: both arms open wide, wrists falling, the chest lifted
  C: {
    root: [0, 0, 0], spine: [-0.2, 0, 0], neck: [-0.05, 0, 0], head: [-0.15, 0, 0],
    shL: [-0.2, 0, 1.62], elL: [0, 0, 0.15], wrL: [0, 0, -0.75],
    shR: [-0.2, 0, -1.62], elR: [0, 0, -0.15], wrR: [0, 0, 0.75]
  }
}
const KEYS = [
  { t: 0, p: 'A' }, { t: 2.6, p: 'A' }, { t: 4.2, p: 'C' }, { t: 6.4, p: 'C' }, { t: 8.0, p: 'B' }, { t: 10.2, p: 'B' }, { t: 12, p: 'A' }
]
const PERIOD = 12
const SPINS = [3.3, 10.9] // moments of the vuelta
const ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
const smooth = (x) => x * x * (3 - 2 * x)

export function createDancer (opts = {}) {
  const rim = opts.rim ?? 0xf4b3c2
  const body = inkMaterial(rim)
  const skirtOut = inkMaterial(rim, 0x2a2230, 1.0, BackSide)
  const skirtIn = new MeshStandardMaterial({ color: 0xc9405e, roughness: 0.8, side: FrontSide })
  const red = new MeshStandardMaterial({ color: 0xe0566f, roughness: 0.6, emissive: 0x3a0a14 })
  const gold = new MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.35, metalness: 0.6, emissive: 0x2a1a00 })

  const dancer = new Group()
  const root = joint(dancer, 0, 0.92, 0)
  const J = { root }

  // the bata: a lathe with three ruffled tiers; deformed every frame
  const prof = [[0.1, 0.03], [0.115, -0.05], [0.14, -0.15], [0.175, -0.26], [0.215, -0.36], [0.265, -0.42], [0.25, -0.445], [0.3, -0.52], [0.36, -0.58], [0.335, -0.6], [0.4, -0.68], [0.49, -0.77], [0.46, -0.8]]
  const skirtGeo = new LatheGeometry(prof.map(([r, y]) => new Vector2(r, y)), 96)
  const base = skirtGeo.attributes.position.array.slice()
  const skirtA = new Mesh(skirtGeo, skirtOut)
  const skirtB = new Mesh(skirtGeo, skirtIn)
  root.add(skirtA, skirtB)

  // legs and heels, seen under the hem when she stamps
  for (const side of [-1, 1]) {
    const hip = joint(root, side * 0.07, -0.5, 0)
    J[side < 0 ? 'legR' : 'legL'] = hip
    hip.add(limb(0.38, 0.034, 0.024, body))
    const shoe = new Mesh(new BoxGeometry(0.05, 0.035, 0.12), body)
    shoe.position.set(0, -0.4, 0.03)
    hip.add(shoe)
    const heel = new Mesh(new CylinderGeometry(0.012, 0.009, 0.05, 6), body)
    heel.position.set(0, -0.395, -0.02)
    hip.add(heel)
  }

  // torso
  const spine = joint(root, 0, 0.02, 0)
  J.spine = spine
  const torsoGeo = new LatheGeometry([[0.1, 0], [0.088, 0.07], [0.098, 0.15], [0.122, 0.25], [0.13, 0.32], [0.128, 0.37], [0.118, 0.41], [0.085, 0.45], [0.04, 0.475]].map(([r, y]) => new Vector2(r, y)), 32)
  torsoGeo.scale(1, 1, 0.72)
  spine.add(new Mesh(torsoGeo, body))
  // a ruffle on the shoulders, like the dress in the second silhouette
  const ruff = new Mesh(new TorusGeometry(0.11, 0.022, 8, 32), body)
  ruff.rotation.x = Math.PI / 2
  ruff.scale.set(1, 0.72, 1)
  ruff.position.y = 0.41
  spine.add(ruff)

  const neck = joint(spine, 0, 0.46, 0)
  J.neck = neck
  const neckGeo = new CylinderGeometry(0.027, 0.031, 0.1, 12)
  neckGeo.translate(0, 0.04, 0)
  neck.add(new Mesh(neckGeo, body))
  const head = joint(neck, 0, 0.08, 0)
  J.head = head
  const skull = new Mesh(new SphereGeometry(0.075, 24, 18), body)
  skull.scale.set(0.86, 1.08, 0.94)
  skull.position.set(0, 0.075, 0.01)
  head.add(skull)
  const nose = new Mesh(new ConeGeometry(0.012, 0.03, 8), body)
  nose.rotation.x = Math.PI / 2
  nose.position.set(0, 0.07, 0.082)
  head.add(nose)
  const chin = new Mesh(new SphereGeometry(0.028, 10, 8), body)
  chin.position.set(0, 0.02, 0.05)
  head.add(chin)
  const bun = new Mesh(new SphereGeometry(0.048, 16, 12), body)
  bun.position.set(0, 0.12, -0.07)
  head.add(bun)
  // the red carnation over the ear and gold hoops
  for (let i = 0; i < 6; i++) {
    const p = new Mesh(new SphereGeometry(0.016, 8, 6), red)
    const a = (i / 6) * Math.PI * 2
    p.position.set(0.062 + Math.cos(a) * 0.016, 0.13 + Math.sin(a) * 0.016, -0.02)
    head.add(p)
  }
  const pc = new Mesh(new SphereGeometry(0.018, 8, 6), red)
  pc.position.set(0.066, 0.13, -0.01)
  head.add(pc)
  for (const side of [-1, 1]) {
    const hoop = new Mesh(new TorusGeometry(0.022, 0.003, 6, 20), gold)
    hoop.position.set(side * 0.066, 0.02, 0)
    hoop.rotation.y = Math.PI / 2
    head.add(hoop)
  }

  // arms and hands
  function arm (side, key) {
    const sh = joint(spine, side * 0.135, 0.405, 0)
    const shoulderBall = new Mesh(new SphereGeometry(0.034, 12, 10), body)
    sh.add(shoulderBall)
    sh.add(limb(0.27, 0.033, 0.026, body))
    const el = joint(sh, 0, -0.27, 0)
    el.add(new Mesh(new SphereGeometry(0.0265, 12, 10), body))
    el.add(limb(0.25, 0.026, 0.017, body))
    const wr = joint(el, 0, -0.25, 0)
    wr.add(new Mesh(new SphereGeometry(0.018, 10, 8), body))
    const palm = new Mesh(new SphereGeometry(0.036, 12, 10), body)
    palm.scale.set(0.75, 1.1, 0.35)
    palm.position.y = -0.036
    wr.add(palm)
    const fingers = []
    for (let i = 0; i < 4; i++) {
      const f = joint(wr, (i - 1.5) * 0.012, -0.07, 0)
      f.add(limb(0.07 - Math.abs(i - 1.3) * 0.009, 0.0068, 0.0042, body))
      fingers.push(f)
    }
    const th = joint(wr, side * 0.024, -0.02, 0.004)
    th.add(limb(0.05, 0.007, 0.005, body))
    th.rotation.z = side * 0.7
    J['sh' + key] = sh; J['el' + key] = el; J['wr' + key] = wr
    J['fi' + key] = fingers
  }
  arm(1, 'L')
  arm(-1, 'R')

  // ── animation state ──
  let yaw = 0
  let prevYaw = 0
  let omega = 0
  let stampT = -10
  let stampSide = 1

  function poseAt (time) {
    const tt = ((time % PERIOD) + PERIOD) % PERIOD
    let i = 0
    while (i < KEYS.length - 1 && KEYS[i + 1].t <= tt) i++
    const a = KEYS[i]; const b = KEYS[Math.min(i + 1, KEYS.length - 1)]
    const k = b.t === a.t ? 0 : smooth((tt - a.t) / (b.t - a.t))
    return { a: POSES[a.p], b: POSES[b.p], k }
  }
  function apply (time) {
    const { a, b, k } = poseAt(time)
    for (const name of Object.keys(POSES.A)) {
      const j = J[name]
      if (!j) continue
      const pa = a[name] || [0, 0, 0]; const pb = b[name] || [0, 0, 0]
      j.rotation.set(pa[0] + (pb[0] - pa[0]) * k, pa[1] + (pb[1] - pa[1]) * k, pa[2] + (pb[2] - pa[2]) * k)
    }
    // floreo: the wrists turn and the fingers open and close like a fan
    for (const key of ['L', 'R']) {
      const s = key === 'L' ? 1 : -1
      J['wr' + key].rotation.y += Math.sin(time * 2.6 + (s > 0 ? 0 : 1.7)) * 0.9
      J['wr' + key].rotation.x += Math.sin(time * 2.1 + s) * 0.35
      J['fi' + key].forEach((f, i) => { f.rotation.z = s * ((i - 1.5) * 0.22 + Math.sin(time * 2.6 + i * 0.5) * 0.25); f.rotation.x = 0.25 + Math.sin(time * 2.6 + i * 0.6) * 0.3 })
    }
  }

  function skirt (time) {
    const pos = skirtGeo.attributes.position
    const arr = pos.array
    const lag = Math.max(-1.3, Math.min(1.3, omega * 0.32))
    const flare = Math.min(0.5, Math.abs(omega) * 0.12) + 0.04 + Math.sin(time * 1.3) * 0.02
    const lift = Math.min(0.2, Math.abs(omega) * 0.05) + 0.015
    const liftDir = -Math.sign(omega || 1) * 1.2 + yaw * 0
    // the hand that holds the skirt (pose B) raises its edge
    const { a, b, k } = poseAt(time)
    const hold = (a === POSES.B ? 1 - k : 0) + (b === POSES.B ? k : 0)
    for (let i = 0; i < arr.length; i += 3) {
      const x0 = base[i]; const y0 = base[i + 1]; const z0 = base[i + 2]
      const r0 = Math.hypot(x0, z0)
      const th0 = Math.atan2(z0, x0)
      const t = Math.max(0, Math.min(1, -y0 / 0.8))
      const t2 = t * t
      const th = th0 - lag * Math.pow(t, 1.4)
      const r = r0 * (1 + flare * t2)
      let y = y0 + t2 * lift * Math.cos(th0 - liftDir) + Math.pow(t, 3) * 0.018 * Math.sin(th0 * 7 + time * 4.5)
      const dh = Math.atan2(Math.sin(th0 - Math.PI), Math.cos(th0 - Math.PI)) // near the hand on the viewer's left (-x)
      y += hold * 0.16 * t2 * Math.exp(-dh * dh * 3)
      arr[i] = Math.cos(th) * r
      arr[i + 1] = y
      arr[i + 2] = Math.sin(th) * r
    }
    pos.needsUpdate = true
    skirtGeo.computeVertexNormals()
  }

  function update (time, dt) {
    // yaw: a slow sway plus two full turns per phrase
    let y = Math.sin(time * 0.45) * 0.55
    const tt = ((time % PERIOD) + PERIOD) % PERIOD
    for (const s0 of SPINS) {
      const u = (tt - s0) / 1.35
      if (u >= 0 && u <= 1) y += ease(u) * Math.PI * 2 * (s0 === SPINS[0] ? 1 : -1)
    }
    yaw = y
    const d = yaw - prevYaw
    const w = Math.abs(d) > 3 ? 0 : d / Math.max(dt, 0.001)
    omega += (w - omega) * Math.min(1, dt * 6)
    prevYaw = yaw
    dancer.rotation.y = yaw

    apply(time)

    // zapateado: on an accent one heel lifts and strikes, the whole body answers
    const st = time - stampT
    const bob = st < 0.35 ? Math.sin((st / 0.35) * Math.PI) : 0
    root.position.y = 0.92 - bob * 0.025 + Math.sin(time * 2) * 0.004
    J.legL.rotation.x = stampSide > 0 ? -bob * 0.5 : 0
    J.legR.rotation.x = stampSide < 0 ? -bob * 0.5 : 0
    J.spine.rotation.x += -bob * 0.06
    skirt(time)
  }
  function stamp (time) {
    stampT = time
    stampSide *= -1
    omega += 1.2 * stampSide
  }
  function setRim (c) {
    for (const m of [body, skirtOut]) m.userData.rim.set(c)
  }
  return { group: dancer, update, stamp, setRim }
}

/** a big soft moon disc for the backdrop */
export function moonDisc (color = 0xfff3d6) {
  return new Mesh(new SphereGeometry(1, 32, 16), new MeshBasicMaterial({ color }))
}
