// Procedural 3D atmospheres (rooms, nature, light). No people: people are ink drawings.
import {
  Color, Fog, Mesh, Group, Points, Sprite, SpriteMaterial, CanvasTexture, BufferGeometry, Float32BufferAttribute,
  PlaneGeometry, SphereGeometry, BoxGeometry, CylinderGeometry, ConeGeometry, TorusGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, PointsMaterial, AmbientLight, HemisphereLight,
  DirectionalLight, PointLight, BackSide, AdditiveBlending, DoubleSide, InstancedMesh, Object3D, RepeatWrapping, SRGBColorSpace
} from 'three'

// ── helpers ───────────────────────────────────────────────────
function rng (seed) {
  let t = seed >>> 0
  return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296 }
}
const mat = (color, o = {}) => {
  const m = new MeshStandardMaterial({ color, roughness: o.rough ?? 0.9, metalness: 0, flatShading: o.flat ?? true, transparent: !!o.opacity, opacity: o.opacity ?? 1 })
  if (o.side !== undefined) m.side = o.side
  return m
}

function sky (scene, top, bottom, mid) {
  const m = new ShaderMaterial({
    side: BackSide, depthWrite: false,
    uniforms: { top: { value: new Color(top) }, bottom: { value: new Color(bottom) }, mid: { value: new Color(mid || bottom) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bottom; uniform vec3 mid; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.6, h)) : mix(mid, bottom, smoothstep(0.0, -0.3, h)); gl_FragColor = vec4(c, 1.0); }'
  })
  const s = new Mesh(new SphereGeometry(400, 24, 16), m)
  scene.add(s)
  return s
}
let dotTex = null
function dotTexture () {
  if (dotTex) return dotTex
  const c = document.createElement('canvas'); c.width = c.height = 64
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
  dotTex = new CanvasTexture(c)
  dotTex.colorSpace = SRGBColorSpace
  return dotTex
}
function glow (color, size, opacity = 0.9) {
  const s = new Sprite(new SpriteMaterial({ map: dotTexture(), color, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending }))
  s.scale.set(size, size, 1)
  return s
}
function particles (n, box, color, size, opacity = 0.8, seed = 1, additive = true) {
  const r = rng(seed)
  const pos = []
  for (let i = 0; i < n; i++) pos.push(box[0] + r() * (box[3] - box[0]), box[1] + r() * (box[4] - box[1]), box[2] + r() * (box[5] - box[2]))
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  const m = new PointsMaterial({ color, size, map: dotTexture(), transparent: true, opacity, depthWrite: false, sizeAttenuation: true })
  if (additive) m.blending = AdditiveBlending
  const p = new Points(g, m)
  p.userData.base = pos.slice()
  p.userData.box = box
  return p
}
function drift (p, t, speed = 0.2, amp = 0.3, rise = 0) {
  const a = p.geometry.attributes.position
  const b = p.userData.base
  const box = p.userData.box
  for (let i = 0; i < a.count; i++) {
    const k = i * 3
    a.array[k] = b[k] + Math.sin(t * speed + i) * amp
    let y = b[k + 1] + Math.cos(t * speed * 1.3 + i * 0.7) * amp * 0.6 + rise * t
    if (rise) y = box[1] + ((y - box[1]) % (box[4] - box[1]) + (box[4] - box[1])) % (box[4] - box[1])
    a.array[k + 1] = y
    a.array[k + 2] = b[k + 2] + Math.sin(t * speed * 0.7 + i * 1.7) * amp
  }
  a.needsUpdate = true
}
function hills (color, size, height, seg, seed = 3, y = 0) {
  const g = new PlaneGeometry(size, size, seg, seg)
  g.rotateX(-Math.PI / 2)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i); const z = p.getZ(i)
    const d = Math.hypot(x, z) / (size / 2)
    const h = (Math.sin(x * 0.045 + seed) * Math.cos(z * 0.05 + seed * 2) + Math.sin(x * 0.11 + z * 0.07) * 0.4) * height * Math.min(1, d * 1.6)
    p.setY(i, h + y)
  }
  g.computeVertexNormals()
  return new Mesh(g, mat(color))
}
function water (color, w, d, seg = 60) {
  const g = new PlaneGeometry(w, d, seg, Math.round(seg * d / w))
  g.rotateX(-Math.PI / 2)
  const m = new MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.1, flatShading: true, transparent: true, opacity: 0.92 })
  const mesh = new Mesh(g, m)
  mesh.userData.base = g.attributes.position.array.slice()
  return mesh
}
function waves (mesh, t, amp = 0.25, f = 0.25) {
  const a = mesh.geometry.attributes.position
  const b = mesh.userData.base
  for (let i = 0; i < a.count; i++) {
    const x = b[i * 3]; const z = b[i * 3 + 2]
    a.array[i * 3 + 1] = Math.sin(x * f + t * 1.1) * amp + Math.cos(z * f * 1.3 + t * 0.8) * amp * 0.7
  }
  a.needsUpdate = true
  mesh.geometry.computeVertexNormals()
}
function scatter (mesh, n, place, seed = 5) {
  const im = new InstancedMesh(mesh.geometry, mesh.material, n)
  const o = new Object3D()
  const r = rng(seed)
  for (let i = 0; i < n; i++) {
    place(o, r, i)
    o.updateMatrix()
    im.setMatrixAt(i, o.matrix)
  }
  return im
}
function oliveTree (scale = 1, col = 0x9cc9a6) {
  const g = new Group()
  const trunk = new Mesh(new CylinderGeometry(0.12, 0.2, 1.2, 5), mat(0x8a6a55))
  trunk.position.y = 0.6
  g.add(trunk)
  for (let i = 0; i < 3; i++) {
    const c = new Mesh(new SphereGeometry(0.7 - i * 0.12, 6, 5), mat(col))
    c.position.set((i - 1) * 0.45, 1.4 + (i % 2) * 0.2, (i % 2 ? 0.2 : -0.2))
    g.add(c)
  }
  g.scale.setScalar(scale)
  return g
}
function cypress (h = 6, col = 0x7fb495) {
  const g = new Group()
  const c = new Mesh(new ConeGeometry(0.7, h, 6), mat(col))
  c.position.y = h / 2
  g.add(c)
  return g
}
function lantern (color = 0xffd27a, intensity = 1.2, dist = 14) {
  const g = new Group()
  const l = new PointLight(color, intensity, dist, 1.6)
  g.add(l)
  const s = glow(color, 1.6, 0.9)
  g.add(s)
  const bulb = new Mesh(new SphereGeometry(0.09, 8, 6), new MeshBasicMaterial({ color }))
  g.add(bulb)
  g.userData.light = l; g.userData.glow = s
  return g
}
function tileTexture (a = '#ffffff', b = '#b4d2ee', c = '#fae6a6') {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128
  const g = cv.getContext('2d')
  g.fillStyle = a; g.fillRect(0, 0, 128, 128)
  g.fillStyle = b
  for (const [x, y] of [[0, 0], [64, 64]]) { g.beginPath(); g.moveTo(x + 32, y + 6); g.lineTo(x + 58, y + 32); g.lineTo(x + 32, y + 58); g.lineTo(x + 6, y + 32); g.fill() }
  g.fillStyle = c
  for (const [x, y] of [[64, 0], [0, 64]]) { g.beginPath(); g.arc(x + 32, y + 32, 14, 0, Math.PI * 2); g.fill() }
  g.strokeStyle = 'rgba(42,34,48,.25)'; g.lineWidth = 2
  g.strokeRect(0, 0, 64, 64); g.strokeRect(64, 64, 64, 64); g.strokeRect(64, 0, 64, 64); g.strokeRect(0, 64, 64, 64)
  const t = new CanvasTexture(cv)
  t.wrapS = t.wrapT = RepeatWrapping
  t.colorSpace = SRGBColorSpace
  return t
}
function stars (n, seed = 9) {
  const r = rng(seed)
  const pos = []
  for (let i = 0; i < n; i++) {
    const th = r() * Math.PI * 2; const ph = 0.15 + r() * 1.2
    pos.push(Math.cos(th) * Math.cos(ph) * 300, Math.sin(ph) * 300, Math.sin(th) * Math.cos(ph) * 300)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  return new Points(g, new PointsMaterial({ color: 0xffffff, size: 2.2, map: dotTexture(), transparent: true, opacity: 0.9, depthWrite: false, sizeAttenuation: false }))
}
function arches (n, span, h, color) {
  const g = new Group()
  for (let i = 0; i < n; i++) {
    const a = new Mesh(new TorusGeometry(span / 2, 0.25, 6, 18, Math.PI), mat(color))
    a.position.set((i - (n - 1) / 2) * span, h, 0)
    g.add(a)
    const ring = new Mesh(new TorusGeometry(0.8, 0.08, 5, 14), mat(0x3d3346))
    ring.position.set((i - (n - 1) / 2) * span, h + span * 0.25, 0)
    g.add(ring)
    const pil = new Mesh(new BoxGeometry(0.9, h + 2, 1.4), mat(0xe9dcc9))
    pil.position.set((i - (n - 1) / 2) * span - span / 2, (h - 2) / 2, 0)
    g.add(pil)
  }
  const deck = new Mesh(new BoxGeometry(n * span + 2, 0.6, 3), mat(0xf1e3cf))
  deck.position.y = h + span / 2 + 0.3
  g.add(deck)
  return g
}

// ── the atmospheres ───────────────────────────────────────────
export const SCENES = {
  delta (scene, cam) {
    sky(scene, 0x4a4a82, 0x2f3456, 0xc99bb3)
    scene.fog = new Fog(0x6a6390, 20, 110)
    scene.add(new HemisphereLight(0xb9b4ff, 0x2d3a3a, 0.7))
    const moonL = new DirectionalLight(0xfff0c8, 0.8); moonL.position.set(-20, 30, -40); scene.add(moonL)
    const moon = glow(0xfff1c2, 30, 1); moon.position.set(-40, 34, -120); scene.add(moon)
    scene.add(stars(260))
    const ground = hills(0x6e8f7a, 260, 2, 60, 2, -0.5); scene.add(ground)
    const river = water(0x8aa6d6, 260, 30); river.position.set(0, 0.1, -26); scene.add(river)
    const r = rng(4)
    for (let i = 0; i < 16; i++) { const c = cypress(5 + r() * 6, 0x557a68); c.position.set(-70 + i * 9 + r() * 4, 0, -46 - r() * 16); scene.add(c) }
    // porch posts and rail in front
    for (let i = -3; i <= 3; i++) { const p = new Mesh(new BoxGeometry(0.25, 3, 0.25), mat(0xd8c3a5)); p.position.set(i * 2.6, 1.5, 4); scene.add(p) }
    const rail = new Mesh(new BoxGeometry(18, 0.18, 0.2), mat(0xd8c3a5)); rail.position.set(0, 2.2, 4); scene.add(rail)
    const flies = particles(90, [-24, 0.5, -30, 24, 6, 6], 0xfff08a, 0.45, 0.9, 7); scene.add(flies)
    cam.position.set(0, 3.2, 10); cam.lookAt(0, 2, -20)
    return { update (t) { waves(river, t * 0.6, 0.12, 0.3); drift(flies, t, 0.6, 0.9); flies.material.opacity = 0.6 + Math.sin(t * 3) * 0.3; cam.position.x = Math.sin(t * 0.08) * 1.2 } }
  },

  sea (scene, cam) {
    sky(scene, 0x8fc3ec, 0xf3d4b8, 0xffd7b8)
    scene.fog = new Fog(0xf8dcc6, 40, 200)
    scene.add(new HemisphereLight(0xfff2dd, 0x7aa7c7, 0.9))
    const sun = new DirectionalLight(0xffe0b0, 1.2); sun.position.set(30, 20, -60); scene.add(sun)
    const sunG = glow(0xffe6a0, 46, 0.95); sunG.position.set(40, 22, -160); scene.add(sunG)
    const sea = water(0x7fb3dc, 300, 160, 70); sea.position.set(0, 0, -60); scene.add(sea)
    const hill = hills(0x9cc4a2, 120, 9, 30, 7, -2); hill.position.set(-70, 0, -110); scene.add(hill)
    // lighthouse
    const lh = new Mesh(new CylinderGeometry(0.7, 1.1, 9, 10), mat(0xfaf6ef)); lh.position.set(36, 4.5, -70); scene.add(lh)
    const lamp = lantern(0xfff0b0, 2, 40); lamp.position.set(36, 9.5, -70); scene.add(lamp)
    // a boat
    const boat = new Group()
    const hull = new Mesh(new BoxGeometry(3, 0.6, 1), mat(0xf4b3c2)); boat.add(hull)
    const mast = new Mesh(new CylinderGeometry(0.05, 0.05, 3), mat(0x6b5a55)); mast.position.y = 1.5; boat.add(mast)
    const sail = new Mesh(new ConeGeometry(0.9, 2.4, 3), mat(0xffffff)); sail.position.set(0.5, 1.6, 0); sail.rotation.z = -0.1; boat.add(sail)
    boat.position.set(-8, 0.3, -30); scene.add(boat)
    const gulls = particles(14, [-30, 8, -60, 30, 18, -20], 0xffffff, 0.8, 0.9, 3, false); scene.add(gulls)
    cam.position.set(0, 3, 12); cam.lookAt(0, 2, -40)
    return { update (t) { waves(sea, t, 0.35, 0.18); boat.position.y = 0.3 + Math.sin(t * 1.2) * 0.2; boat.rotation.z = Math.sin(t) * 0.06; drift(gulls, t, 0.4, 2) } }
  },

  theatre (scene, cam) {
    scene.background = new Color(0x3a2b3e)
    scene.fog = new Fog(0x3a2b3e, 12, 40)
    scene.add(new AmbientLight(0xffe6ee, 0.35))
    const floor = new Mesh(new PlaneGeometry(30, 14), mat(0xd9a96c, { flat: false }))
    floor.rotation.x = -Math.PI / 2; scene.add(floor)
    const planks = new Group()
    for (let i = -14; i <= 14; i += 1.2) { const p = new Mesh(new BoxGeometry(0.03, 0.01, 14), new MeshBasicMaterial({ color: 0x8a6440 })); p.position.set(i, 0.006, 0); planks.add(p) }
    scene.add(planks)
    const back = new Mesh(new PlaneGeometry(30, 12), mat(0x5b4566)); back.position.set(0, 6, -6); scene.add(back)
    // curtains: wavy planes
    const curtains = []
    for (const side of [-1, 1]) {
      const g = new PlaneGeometry(6, 12, 30, 4)
      const p = g.attributes.position
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 3.2) * 0.35)
      g.computeVertexNormals()
      const c = new Mesh(g, new MeshStandardMaterial({ color: 0xd8647a, roughness: 0.8, side: DoubleSide }))
      c.position.set(side * 9.5, 6, -2)
      scene.add(c); curtains.push(c)
    }
    // spotlights: additive cones
    const cones = []
    const coneMat = (c) => new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16, blending: AdditiveBlending, depthWrite: false, side: DoubleSide })
    for (const [x, c] of [[-3, 0xfff0b8], [2.5, 0xf4b3c2], [6, 0xb4d2ee]]) {
      const cone = new Mesh(new ConeGeometry(2.4, 12, 24, 1, true), coneMat(c))
      cone.position.set(x, 6, -1); scene.add(cone); cones.push(cone)
      const pl = new PointLight(c, 2.2, 10, 1.4); pl.position.set(x, 1.5, 0); scene.add(pl)
    }
    const chair = new Mesh(new BoxGeometry(0.9, 0.08, 0.9), mat(0x6b4a33)); chair.position.set(-3, 0.9, -1); scene.add(chair)
    for (const [dx, dz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) { const l = new Mesh(new BoxGeometry(0.06, 0.9, 0.06), mat(0x6b4a33)); l.position.set(-3 + dx, 0.45, -1 + dz); scene.add(l) }
    const dust = particles(220, [-9, 0, -4, 9, 10, 4], 0xffe9c4, 0.08, 0.7, 11); scene.add(dust)
    cam.position.set(0, 3, 11); cam.lookAt(0, 3, -2)
    return { update (t) { drift(dust, t, 0.15, 0.4, 0.05); cones.forEach((c, i) => { c.rotation.z = Math.sin(t * 0.4 + i * 2) * 0.12 }); curtains.forEach((c, i) => { c.rotation.y = Math.sin(t * 0.5 + i) * 0.03 }) } }
  },

  road (scene, cam) {
    sky(scene, 0x9dccf0, 0xf6e7c7, 0xfff2d6)
    scene.fog = new Fog(0xfbeed8, 30, 160)
    scene.add(new HemisphereLight(0xfff7e6, 0xc7b38a, 1))
    const sun = new DirectionalLight(0xfff0c4, 1.1); sun.position.set(-30, 40, -20); scene.add(sun)
    const ground = hills(0xe9d29b, 400, 7, 80, 5, -1); scene.add(ground)
    const road = new Mesh(new PlaneGeometry(4, 400), mat(0xcfc3b6)); road.rotation.x = -Math.PI / 2; road.position.y = 0.05; scene.add(road)
    const tree = oliveTree(1)
    const trees = new Group()
    const r = rng(8)
    for (let row = 0; row < 14; row++) for (let i = 0; i < 18; i++) {
      const tt = tree.clone()
      const side = i % 2 ? 1 : -1
      tt.position.set(side * (6 + Math.floor(i / 2) * 5 + r()), 0, -row * 10 + r() * 2)
      tt.scale.setScalar(0.8 + r() * 0.5)
      trees.add(tt)
    }
    scene.add(trees)
    // white village on a far hill
    for (let i = 0; i < 18; i++) { const h = new Mesh(new BoxGeometry(2, 1.5, 2), mat(0xfbf8f2)); h.position.set(30 + (i % 6) * 2.3, 12 + Math.floor(i / 6) * 1.6, -120 + (i % 3)); scene.add(h) }
    cam.position.set(0, 2.2, 6); cam.lookAt(0, 2, -30)
    return { update (t) { trees.position.z = (t * 6) % 10; cam.position.x = Math.sin(t * 0.3) * 0.4; cam.position.y = 2.2 + Math.sin(t * 7) * 0.03 } }
  },

  alley (scene, cam) {
    sky(scene, 0x2a2550, 0x3b3463, 0x5c4f86)
    scene.fog = new Fog(0x3b3463, 8, 60)
    scene.add(new HemisphereLight(0x9b93d6, 0x2a2430, 0.45))
    scene.add(stars(200, 21))
    const floor = new Mesh(new PlaneGeometry(6, 80, 12, 80), mat(0x7c708c)); floor.rotation.x = -Math.PI / 2; floor.position.z = -30; scene.add(floor)
    const lights = []
    const r = rng(14)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const h = 6 + r() * 5
        const b = new Mesh(new BoxGeometry(3, h, 7), mat([0xefe6f2, 0xf3dfe4, 0xe5e3f4][i % 3]))
        b.position.set(side * 4.5, h / 2, -i * 7.5)
        scene.add(b)
        if (r() > 0.35) {
          const w = new Mesh(new PlaneGeometry(0.9, 1.3), new MeshBasicMaterial({ color: r() > 0.5 ? 0xffd88a : 0x3a3250 }))
          w.position.set(side * 2.99, 2.4 + r() * 2.5, -i * 7.5 + (r() - 0.5) * 3)
          w.rotation.y = -side * Math.PI / 2
          scene.add(w)
        }
      }
    }
    for (let i = 0; i < 4; i++) { const l = lantern(0xffc878, 1.6, 12); l.position.set(i % 2 ? 2.7 : -2.7, 3.4, -4 - i * 11); scene.add(l); lights.push(l) }
    const moths = particles(60, [-2.5, 1, -40, 2.5, 5, 2], 0xffe2a8, 0.08, 0.8, 5); scene.add(moths)
    cam.position.set(0, 1.8, 5); cam.lookAt(0, 2.4, -20)
    return { update (t) { drift(moths, t, 0.9, 0.5); lights.forEach((l, i) => { l.userData.light.intensity = 1.4 + Math.sin(t * 9 + i * 3) * 0.12 + Math.sin(t * 23 + i) * 0.06 }); cam.position.z = 5 - (Math.sin(t * 0.15) + 1) * 2 } }
  },

  patio (scene, cam) {
    sky(scene, 0x7d78b8, 0xf2c9b8, 0xf6b9a8)
    scene.fog = new Fog(0xf2c9b8, 20, 70)
    scene.add(new HemisphereLight(0xfff0e6, 0xd8b8a8, 0.75))
    const tex = tileTexture()
    tex.repeat.set(8, 8)
    const floor = new Mesh(new PlaneGeometry(24, 24), new MeshStandardMaterial({ map: tex, roughness: 0.7 }))
    floor.rotation.x = -Math.PI / 2; scene.add(floor)
    // white walls with arches (cloister)
    const wallM = mat(0xfbf3ea)
    for (const [x, z, ry] of [[0, -10, 0], [-10, 0, Math.PI / 2], [10, 0, -Math.PI / 2]]) {
      const w = new Group()
      for (let i = -2; i <= 2; i++) {
        const col = new Mesh(new CylinderGeometry(0.25, 0.3, 4, 10), wallM); col.position.set(i * 4, 2, 0); w.add(col)
        const ar = new Mesh(new TorusGeometry(2, 0.25, 6, 16, Math.PI), mat(0xf4e7d8)); ar.position.set(i * 4 + 2, 4, 0); if (i < 2) w.add(ar)
      }
      const top = new Mesh(new BoxGeometry(20, 2.5, 1.2), wallM); top.position.set(0, 7, 0); w.add(top)
      const backW = new Mesh(new BoxGeometry(20, 7, 0.3), mat(0xf7d9c8)); backW.position.set(0, 3.5, -2); w.add(backW)
      w.position.set(x, 0, z); w.rotation.y = ry
      scene.add(w)
    }
    // well in the middle
    const well = new Mesh(new CylinderGeometry(1.2, 1.3, 1, 16, 1, true), mat(0xfaf2e8, { side: DoubleSide })); well.position.set(2, 0.5, -2); scene.add(well)
    const wellRim = new Mesh(new TorusGeometry(1.25, 0.12, 6, 20), mat(0xe8b04a)); wellRim.rotation.x = Math.PI / 2; wellRim.position.set(2, 1, -2); scene.add(wellRim)
    // lemon tree
    const lt = oliveTree(1.6, 0x88c49a)
    lt.position.set(-3.5, 0, -3)
    const r = rng(2)
    for (let i = 0; i < 20; i++) { const l = new Mesh(new SphereGeometry(0.1, 6, 5), new MeshBasicMaterial({ color: 0xffe066 })); l.position.set((r() - 0.5) * 2, 1.2 + r() * 0.8, (r() - 0.5) * 1.2); lt.add(l) }
    scene.add(lt)
    // pots with carnations along the walls
    for (let i = 0; i < 12; i++) {
      const pot = new Mesh(new CylinderGeometry(0.35, 0.25, 0.6, 8), mat(0xe08a5a))
      const a = (i / 12) * Math.PI * 1.6 - Math.PI * 0.3
      pot.position.set(Math.cos(a) * 8, 0.3, -Math.abs(Math.sin(a)) * 8)
      scene.add(pot)
      const fl = new Mesh(new SphereGeometry(0.32, 7, 5), mat(i % 3 ? 0xe0566f : 0xf4b3c2)); fl.position.set(pot.position.x, 0.8, pot.position.z); scene.add(fl)
    }
    // string of lights
    const bulbs = []
    for (let i = 0; i < 9; i++) { const l = lantern(0xffd890, 0.6, 7); l.position.set(-8 + i * 2, 5 - Math.sin((i / 8) * Math.PI) * 1.2, -4 + i * 0.4); scene.add(l); bulbs.push(l) }
    const petals = particles(40, [-8, 0.3, -8, 8, 6, 4], 0xfff6c8, 0.12, 0.8, 3); scene.add(petals)
    cam.position.set(0, 3.5, 9); cam.lookAt(0, 1.8, -3)
    return { update (t) { cam.position.x = Math.sin(t * 0.08) * 3; cam.lookAt(0, 1.8, -3); drift(petals, t, 0.4, 0.6, -0.08); bulbs.forEach((b, i) => { b.userData.glow.material.opacity = 0.7 + Math.sin(t * 2 + i) * 0.2 }) } }
  },

  kitchen (scene, cam) {
    scene.background = new Color(0xf6d6c3)
    scene.fog = new Fog(0xf6d6c3, 10, 30)
    scene.add(new HemisphereLight(0xfff0e0, 0xc59a84, 0.6))
    const win = new DirectionalLight(0xfff3d6, 0.7); win.position.set(-6, 8, 6); scene.add(win)
    const tex = tileTexture('#ffffff', '#bfe6d2', '#f4b3c2'); tex.repeat.set(8, 3)
    const wall = new Mesh(new PlaneGeometry(16, 6), new MeshStandardMaterial({ map: tex, roughness: 0.6 })); wall.position.set(0, 3, -4); scene.add(wall)
    const upper = new Mesh(new PlaneGeometry(16, 4), mat(0xfbeee2)); upper.position.set(0, 8, -4); scene.add(upper)
    const floor = new Mesh(new PlaneGeometry(16, 12), mat(0xd9a074)); floor.rotation.x = -Math.PI / 2; scene.add(floor)
    const counter = new Mesh(new BoxGeometry(10, 2, 2), mat(0xfaf6ef)); counter.position.set(0, 1, -3); scene.add(counter)
    const top = new Mesh(new BoxGeometry(10.2, 0.15, 2.2), mat(0xc99a74)); top.position.set(0, 2.05, -3); scene.add(top)
    // the pot on the fire
    const pot = new Mesh(new CylinderGeometry(0.8, 0.7, 0.9, 16), mat(0x8fb3d9, { flat: false, rough: 0.4 })); pot.position.set(0.5, 2.6, -3); scene.add(pot)
    const fire = new PointLight(0xff9a4a, 2.5, 8, 1.5); fire.position.set(0.5, 2.15, -2.4); scene.add(fire)
    const flame = glow(0xffa04a, 1.6, 0.9); flame.position.set(0.5, 2.15, -2.3); scene.add(flame)
    // shelf with jars, hanging garlic
    const shelf = new Mesh(new BoxGeometry(5, 0.12, 0.6), mat(0xb98a66)); shelf.position.set(-3, 5.4, -3.7); scene.add(shelf)
    const jc = [0xe8b04a, 0xe0566f, 0xbfe6d2, 0xfae6a6, 0xf4b3c2]
    jc.forEach((c, i) => { const j = new Mesh(new CylinderGeometry(0.25, 0.25, 0.6, 10), mat(c)); j.position.set(-5 + i * 1, 5.8, -3.7); scene.add(j) })
    for (let i = 0; i < 6; i++) { const g = new Mesh(new SphereGeometry(0.22, 7, 6), mat(0xfaf6ef)); g.position.set(4 + (i % 2) * 0.2, 6 - i * 0.4, -3.6); scene.add(g) }
    // window light
    const winP = new Mesh(new PlaneGeometry(2.4, 2), new MeshBasicMaterial({ color: 0xcfe6fa })); winP.position.set(3.5, 7.4, -3.95); scene.add(winP)
    const steam = particles(80, [-0.4, 3, -3.6, 1.4, 8, -2.4], 0xffffff, 0.5, 0.35, 4, false); scene.add(steam)
    cam.position.set(0, 4, 7); cam.lookAt(0, 3.4, -3)
    return { update (t) { drift(steam, t, 0.5, 0.4, 0.5); fire.intensity = 2.3 + Math.sin(t * 13) * 0.3 + Math.sin(t * 29) * 0.2; flame.scale.setScalar(1.5 + Math.sin(t * 11) * 0.15); cam.position.x = Math.sin(t * 0.12) * 0.8 } }
  },

  river (scene, cam) {
    sky(scene, 0x8a86c9, 0xf6b7a6, 0xfbc6a0)
    scene.fog = new Fog(0xf8c3a8, 30, 170)
    scene.add(new HemisphereLight(0xffeee4, 0x9db0dc, 1.15))
    const sun = new DirectionalLight(0xffc89a, 0.8); sun.position.set(-40, 30, 20); scene.add(sun)
    const sunG = glow(0xffd08a, 34, 0.7); sunG.position.set(-30, 18, -160); scene.add(sunG)
    const river = water(0xb9c9f0, 300, 120, 70); river.material.roughness = 0.6; river.position.z = -30; scene.add(river)
    const bridge = arches(5, 8, 3, 0xe9dcc9); bridge.position.set(0, -1, -34); scene.add(bridge)
    // chapel tower
    const tw = new Mesh(new BoxGeometry(2.2, 7, 2.2), mat(0xefc469)); tw.position.set(22, 3.5, -36); scene.add(tw)
    const dome = new Mesh(new SphereGeometry(1.2, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x8fb3d9)); dome.position.set(22, 7, -36); scene.add(dome)
    // houses of Triana on the far bank
    const r = rng(6)
    for (let i = 0; i < 26; i++) { const h = 3 + r() * 4; const b = new Mesh(new BoxGeometry(3, h, 3), mat([0xfae6a6, 0xf4b3c2, 0xfbf8f2, 0xf8cfb2][i % 4])); b.position.set(-60 + i * 4.6, h / 2 - 0.5, -60 - r() * 6); scene.add(b) }
    const birds = particles(16, [-40, 14, -90, 40, 26, -40], 0x3a3046, 0.7, 0.9, 12, false); scene.add(birds)
    cam.position.set(0, 3, 14); cam.lookAt(0, 2, -40)
    return { update (t) { waves(river, t * 0.7, 0.18, 0.2); drift(birds, t, 0.3, 4); cam.position.x = Math.sin(t * 0.07) * 4 } }
  },

  night (scene, cam) {
    sky(scene, 0x1f2250, 0x2a2c5a, 0x4a3f7a)
    scene.fog = new Fog(0x2a2c5a, 30, 150)
    scene.add(new HemisphereLight(0x8a86d6, 0x1b1f33, 0.5))
    scene.add(stars(420, 33))
    const moon = glow(0xfff1c2, 22, 1); moon.position.set(30, 40, -120); scene.add(moon)
    const ml = new DirectionalLight(0xd6dcff, 0.5); ml.position.set(30, 40, -60); scene.add(ml)
    const river = water(0x3b4a86, 300, 120, 60); river.position.z = -30; scene.add(river)
    const bridge = arches(5, 8, 3, 0xbab0c9); bridge.position.set(0, -1, -34); scene.add(bridge)
    const lamps = []
    for (let i = -4; i <= 4; i++) { const l = lantern(0xffd690, 1.4, 14); l.position.set(i * 4.5, 9, -34); scene.add(l); lamps.push(l) }
    const refl = particles(140, [-22, 0.1, -32, 22, 0.3, 0], 0xffd690, 0.35, 0.7, 2); scene.add(refl)
    cam.position.set(0, 3, 14); cam.lookAt(0, 3.5, -40)
    return { update (t) { waves(river, t * 0.5, 0.15, 0.25); drift(refl, t, 1.2, 0.3); refl.material.opacity = 0.5 + Math.sin(t * 2) * 0.2; lamps.forEach((l, i) => { l.userData.glow.material.opacity = 0.8 + Math.sin(t * 3 + i) * 0.1 }) } }
  },

  campo (scene, cam) {
    sky(scene, 0x9b8fd0, 0xffd29a, 0xffb48a)
    scene.fog = new Fog(0xffc79a, 30, 180)
    scene.add(new HemisphereLight(0xffe6c4, 0xc69a5a, 1))
    const sun = new DirectionalLight(0xffb070, 1.2); sun.position.set(10, 8, -60); scene.add(sun)
    const sunG = glow(0xffa860, 70, 0.95); sunG.position.set(10, 10, -170); scene.add(sunG)
    const g1 = hills(0xe8b86a, 400, 10, 80, 9, -2); scene.add(g1)
    const tree = oliveTree(1.3)
    const r = rng(19)
    for (let i = 0; i < 26; i++) { const t = tree.clone(); t.position.set((r() - 0.5) * 140, 0, -10 - r() * 100); t.scale.setScalar(0.8 + r()); scene.add(t) }
    const grass = particles(500, [-30, 0, -40, 30, 1.2, 8], 0xfff0b0, 0.12, 0.7, 4); scene.add(grass)
    const birds = particles(10, [-30, 12, -80, 30, 20, -40], 0x3a3046, 0.7, 0.9, 8, false); scene.add(birds)
    cam.position.set(0, 4, 12); cam.lookAt(0, 3, -40)
    return { update (t) { drift(grass, t, 1.4, 0.15); drift(birds, t, 0.25, 4); cam.position.x = Math.sin(t * 0.05) * 6; cam.lookAt(0, 3, -40) } }
  },

  stage (scene, cam) {
    scene.background = new Color(0x2a2232)
    scene.fog = new Fog(0x2a2232, 14, 50)
    scene.add(new AmbientLight(0xf4d6e6, 0.25))
    const floor = new Mesh(new BoxGeometry(18, 0.6, 8), mat(0xd9a96c)); floor.position.set(0, 0.3, -2); scene.add(floor)
    const ground = new Mesh(new PlaneGeometry(80, 80), mat(0x2f2638)); ground.rotation.x = -Math.PI / 2; scene.add(ground)
    // three floors of wooden galleries
    for (let f = 0; f < 3; f++) {
      const gal = new Mesh(new BoxGeometry(30, 0.4, 2), mat(0x8a6a55)); gal.position.set(0, 4 + f * 3.4, -9); scene.add(gal)
      for (let i = -7; i <= 7; i++) {
        const post = new Mesh(new BoxGeometry(0.2, 3.4, 0.2), mat(0x6b4f3e)); post.position.set(i * 2, 5.7 + f * 3.4 - 3.4 / 2 + 0.2, -8); scene.add(post)
        if ((i + f) % 3 === 0) { const l = glow(0xffd88a, 0.8, 0.8); l.position.set(i * 2 + 1, 5 + f * 3.4, -9.5); scene.add(l) }
      }
    }
    const cones = []
    const coneMat = (c) => new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.14, blending: AdditiveBlending, depthWrite: false, side: DoubleSide })
    for (const [x, c] of [[-3, 0xfff0b8], [3, 0xf4b3c2], [0, 0xd9cdf3]]) {
      const cone = new Mesh(new ConeGeometry(2.8, 14, 24, 1, true), coneMat(c)); cone.position.set(x, 7.6, -2); scene.add(cone); cones.push(cone)
      const pl = new PointLight(c, 3, 12, 1.4); pl.position.set(x, 2.4, -1); scene.add(pl)
    }
    const haze = particles(260, [-10, 0.8, -6, 10, 12, 3], 0xffe2f0, 0.1, 0.6, 15); scene.add(haze)
    const moonL = glow(0xfff1c2, 10, 0.8); moonL.position.set(14, 26, -40); scene.add(moonL)
    scene.add(stars(140, 44))
    cam.position.set(0, 3.2, 12); cam.lookAt(0, 3, -4)
    return { update (t) { drift(haze, t, 0.12, 0.5, 0.06); cones.forEach((c, i) => { c.rotation.z = Math.sin(t * 0.6 + i * 2.2) * 0.25; c.position.x = [-3, 3, 0][i] + Math.sin(t * 0.6 + i * 2.2) * 1.6 }) } }
  }
}
