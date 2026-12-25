import * as THREE from 'three'
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { feature, mesh } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import type { FeatureCollection, Geometry } from 'geojson'
import { borderYears, load, type Route } from '../lib/data.ts'
import { anchor, polityAt, toShapes, type Polity, type Shape } from '../lib/geo.ts'
import { THEMES } from '../lib/theme.ts'
import { reduced } from '../lib/store.ts'
import { haloFrag, haloVert, surfaceFrag, surfaceVert } from './shaders.ts'

export type Pin = { id: string; lat: number; lon: number; label: string; year: string; color: string; img?: string; icon: string; rank: number; big?: boolean; num?: number; pulse?: boolean }
type Snap = { year: number; shapes: Shape[]; lines: Float32Array }
type LL = [number, number] // lon, lat

const D2R = Math.PI / 180
export const toVec = (lat: number, lon: number, r = 1) => {
  const p = (90 - lat) * D2R, t = (lon + 180) * D2R
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t))
}
const toLatLon = (v: THREE.Vector3) => { const n = v.clone().normalize(); return { lat: 90 - Math.acos(n.y) / D2R, lon: ((Math.atan2(n.z, -n.x) / D2R + 360) % 360) - 180 } }
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const hashName = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
const nearestSnap = (y: number) => { let best = borderYears[0]; for (const b of borderYears) if (b <= y) best = b; return best }
const NONE = new Float32Array(0)

export class Globe {
  onPick?: (id: string) => void
  onGround?: (lat: number, lon: number, polity: Polity | undefined) => void
  onHover?: (p: { x: number; y: number; polity: Polity } | null) => void
  private r: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50)
  private mat: THREE.ShaderMaterial
  private halo: THREE.ShaderMaterial
  private stars: THREE.Points
  private lat = 24; private lon = 24; private dist = 6.6
  private vel = { x: 0, y: 0 }
  private fly: { t: number; dur: number; a: THREE.Vector3; b: THREE.Vector3; d0: number; d1: number } | null = null
  private shift = { x: 0, y: 0, tx: 0, ty: 0 }
  private pins = new Map<string, { pin: Pin; el: HTMLButtonElement; pos: THREE.Vector3; mode: string }>()
  private labels: { el: HTMLDivElement; pos: THREE.Vector3; area: number; w: number }[] = []
  private snap: Snap | null = null
  private snapWanted?: number = NaN
  private snapTimer = 0; private snapAt = 0
  private theme = ''
  private lineA: LineSegments2; private lineB: LineSegments2
  private hi: LineSegments2; private path: LineSegments2
  private routes = new Map<string, { objs: LineSegments2[]; dots: THREE.Mesh[]; pts: THREE.Vector3[][]; mat: LineMaterial; o: number; want: number }>()
  private pathGrow = 1
  private clock = new THREE.Clock()
  private raf = 0; private running = false; private lastLayout = 0
  private ptrs = new Map<number, { x: number; y: number }>()
  private moved = 0; private pinch = 0
  private spin = 0
  private ro: ResizeObserver
  private terrOn = 1
  private mats: LineMaterial[] = []
  private world?: Promise<FeatureCollection>
  private wanted: string | null = null
  private small = Math.min(innerWidth, innerHeight) < 700
  private iceTarget = 0; private lavaTarget = 0
  ready: Promise<void>

  constructor(private host: HTMLElement, private overlay: HTMLElement) {
    this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.r.domElement.setAttribute('role', 'img')
    this.r.domElement.setAttribute('aria-label', 'Interactive globe. Drag to turn it, scroll to zoom. Events are also listed in the side panel.')
    host.appendChild(this.r.domElement)
    const loader = new THREE.TextureLoader(), sfx = this.small ? '-sm' : ''
    const tex = (f: string, srgb: boolean) => new Promise<THREE.Texture>((res) => loader.load(`./tex/${f}${sfx}.webp`, (t) => {
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = this.r.capabilities.getMaxAnisotropy(); t.wrapS = THREE.RepeatWrapping; res(t)
    }, undefined, () => res(new THREE.Texture())))
    const pal = () => ({ sea: new THREE.Color(), seaDeep: new THREE.Color(), land: new THREE.Color(), landHi: new THREE.Color(), edge: new THREE.Color(), marble: 0, lights: 0, lines: 0 })
    const blank = () => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t }
    this.mat = new THREE.ShaderMaterial({
      vertexShader: surfaceVert, fragmentShader: surfaceFrag, uniforms: {
        tSurface: { value: blank() }, tMarble: { value: blank() }, tTerrA: { value: blank() }, tTerrB: { value: blank() }, uTerrMix: { value: 1 }, uTerrOn: { value: 1 },
        uFlood: { value: 1 }, uOrigin: { value: new THREE.Vector3(0, 0, 1) }, uFrom: { value: pal() }, uTo: { value: pal() }, uIce: { value: 0 }, uLava: { value: 0 }, uReveal: { value: 1 },
      },
    })
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), this.mat))
    this.halo = new THREE.ShaderMaterial({ vertexShader: haloVert, fragmentShader: haloFrag, transparent: true, depthWrite: false, side: THREE.BackSide, uniforms: { uColor: { value: new THREE.Color() }, uPower: { value: 1.4 } } })
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.17, 64, 48), this.halo))

    const n = 1400, sp = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(20 + Math.random() * 15); sp.set([v.x, v.y, v.z], i * 3) }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.7, depthWrite: false }))
    this.scene.add(this.stars)

    this.lineA = this.line(1.1); this.lineB = this.line(1.1); this.hi = this.line(2.6); this.path = this.line(3)
    this.scene.add(this.lineA, this.lineB, this.hi, this.path)

    this.ready = Promise.all([tex('surface', false), tex('marble', true)]).then(([a, b]) => { this.mat.uniforms.tSurface.value = a; this.mat.uniforms.tMarble.value = b })
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host); this.resize()
    this.listen()
    this.setRunning(true)
  }

  // ---------- public API
  setRunning(on: boolean) { if (on === this.running) return; this.running = on; if (on) { this.clock.getDelta(); this.raf = requestAnimationFrame(this.frame) } else cancelAnimationFrame(this.raf) }
  setSpin(v: number) { this.spin = reduced() ? 0 : v }
  /** Moves the globe away from open panels, in pixels. */
  setShift(x: number, y: number) { this.shift.tx = x; this.shift.ty = y; if (reduced()) { this.shift.x = x; this.shift.y = y } }
  zoom(k: number) { this.fly = null; this.goTo(this.lat, this.lon, THREE.MathUtils.clamp(this.dist * k, 1.7, 7.5), 260) }
  goTo(lat: number, lon: number, dist = 3.4, dur = 1500) {
    this.vel.x = this.vel.y = 0
    const la = THREE.MathUtils.clamp(lat, -78, 78)
    if (reduced() || dur === 0) { this.lat = la; this.lon = lon; this.dist = dist; this.fly = null; return }
    const a = toVec(this.lat, this.lon), b = toVec(la, lon)
    this.fly = { t: 0, dur: dur === 1500 ? 900 + a.angleTo(b) * 620 : dur, a, b, d0: this.dist, d1: dist }
  }
  setTheme(id: string) {
    if (id === this.theme) return
    const first = !this.theme, t = THEMES[id], u = this.mat.uniforms
    this.theme = id
    if (first || u.uFlood.value > 0.5) { const f = u.uFrom.value, to = u.uTo.value; for (const k of ['sea', 'seaDeep', 'land', 'landHi', 'edge']) f[k].copy(to[k]); f.marble = to.marble; f.lights = to.lights; f.lines = to.lines }
    for (const k of ['sea', 'seaDeep', 'land', 'landHi', 'edge'] as const) u.uTo.value[k].set(t[k])
    u.uTo.value.marble = t.marble; u.uTo.value.lights = t.lights; u.uTo.value.lines = t.lines
    u.uOrigin.value.copy(toVec(this.lat, this.lon))
    u.uFlood.value = first || reduced() ? 1 : 0
    this.halo.uniforms.uColor.value.set(t.dark ? t.accent : t.seaDeep); this.halo.uniforms.uPower.value = t.dark ? 1.5 : 0.9
    ;(this.stars.material as THREE.PointsMaterial).color.set(t.ink); (this.stars.material as THREE.PointsMaterial).opacity = t.dark ? 0.6 : 0
    for (const m of [this.lineA, this.lineB]) (m.material as LineMaterial).color.set(t.edge)
    this.hi.material.color.set(t.accent); this.path.material.color.set(t.accent)
    if (this.snap) this.drawSnap(this.snap)
  }
  setYear(y: number) {
    this.iceTarget = y < -11000 && y > -120000 ? Math.min(1, y < -24000 ? 0.55 + 0.45 * Math.max(0, 1 - (-24000 - y) / 60000) : (-y - 9000) / 14000) : 0
    this.lavaTarget = y < -4.3e9 ? 1 : y < -3.9e9 ? (-3.9e9 - y) / 4e8 : 0
    const want = y < borderYears[0] ? NaN : nearestSnap(y)
    if (Object.is(want, this.snapWanted)) return
    this.snapWanted = want; clearTimeout(this.snapTimer)
    if (Number.isNaN(want)) return this.drawSnap({ year: NaN, shapes: [], lines: NONE })
    // while the years race past, a new map every half second is enough; drawing each one would make the globe stutter
    this.snapTimer = window.setTimeout(() => this.loadSnap(want), Math.max(0, this.snapAt + 500 - performance.now()))
  }
  private loadSnap(want: number) {
    this.snapAt = performance.now()
    load<Topology>(`borders/${want}.json`).then((topo) => {
      if (this.snapWanted !== want) return
      const obj = topo.objects.p as Parameters<typeof mesh>[1]
      const shapes = toShapes((feature(topo, topo.objects.p) as unknown as FeatureCollection<Geometry, Polity>).features)
      this.drawSnap({ year: want, shapes, lines: segs(mesh(topo, obj, (a, b) => a !== b).coordinates as LL[][], 1.0012) })
    }).catch(() => { if (this.snapWanted !== want) return; this.snapWanted = undefined; this.drawSnap({ year: NaN, shapes: [], lines: NONE }) }) // no map is better than the wrong century, and the next move tries again
  }
  get borderYear() { return this.snap?.year }
  setBorders(on: boolean) { this.terrOn = on ? 1 : 0 }
  polityAt(lat: number, lon: number) { return this.snap ? polityAt(this.snap.shapes, [lon, lat]) : undefined }

  setPins(list: Pin[], active?: string) {
    const keep = new Set(list.map((p) => p.id))
    for (const [id, p] of this.pins) if (!keep.has(id)) { p.el.classList.add('out'); setTimeout(() => p.el.remove(), 200); this.pins.delete(id) }
    for (const pin of list) {
      let p = this.pins.get(pin.id)
      if (!p) {
        const el = document.createElement('button')
        el.type = 'button'; el.className = 'pin'; el.dataset.mode = 'dot'
        el.innerHTML = `<span class="pin-in"><span class="pin-face"></span></span><span class="pin-tip"></span>`
        el.addEventListener('click', () => this.onPick?.(pin.id))
        this.overlay.appendChild(el)
        p = { pin, el, pos: toVec(pin.lat, pin.lon, 1.002), mode: 'dot' }
        this.pins.set(pin.id, p)
      }
      p.pin = pin
      p.el.style.setProperty('--c', pin.color); p.el.toggleAttribute('data-pulse', !!pin.pulse)
      p.el.setAttribute('aria-label', `${pin.label}, ${pin.year}`)
      const face = p.el.querySelector<HTMLElement>('.pin-face')!, tip = p.el.querySelector<HTMLElement>('.pin-tip')!
      const html = pin.num ? `<b>${pin.num}</b>` : pin.img ? `<img src="${pin.img}" alt="" width="44" height="44" draggable="false">` : pin.icon
      if (face.dataset.k !== html) { face.innerHTML = html; face.dataset.k = html }
      tip.textContent = pin.label; const y = document.createElement('small'); y.textContent = pin.year; tip.prepend(y)
      p.el.toggleAttribute('data-active', pin.id === active)
    }
    this.lastLayout = 0
  }

  /** Lifted arc through the stops of a journey, drawn progressively. */
  setPath(stops: LL[] | null, upTo = Infinity) {
    if (!stops || stops.length < 2) { this.setLine(this.path, NONE); return }
    const out: number[] = []
    for (let i = 0; i < Math.min(stops.length - 1, upTo); i++) {
      const a = toVec(stops[i][1], stops[i][0]), b = toVec(stops[i + 1][1], stops[i + 1][0]), ang = a.angleTo(b), n = Math.max(6, Math.ceil(ang * 34)), h = Math.min(0.24, ang * 0.17)
      let prev = a.clone().multiplyScalar(1.003)
      for (let k = 1; k <= n; k++) { const t = k / n, p = slerp(a, b, t).multiplyScalar(1.003 + Math.sin(t * Math.PI) * h); out.push(prev.x, prev.y, prev.z, p.x, p.y, p.z); prev = p }
    }
    const before = this.path.visible ? (this.path.geometry as LineSegmentsGeometry).instanceCount : 0
    this.setLine(this.path, new Float32Array(out))
    this.pathGrow = reduced() ? Infinity : Math.min(before, out.length / 6)
  }
  setRoutes(list: Route[], colorOf: (r: Route) => string) {
    const on = new Set(list.map((r) => r.id))
    for (const [id, r] of this.routes) r.want = on.has(id) ? 1 : 0
    for (const r of list) {
      if (this.routes.has(r.id)) { this.routes.get(r.id)!.mat.color.set(colorOf(r)); continue }
      const mat = this.lineMat(2.2); mat.dashed = true; mat.dashSize = 0.028; mat.gapSize = 0.018; mat.color.set(colorOf(r)); mat.opacity = 0
      const pts = r.paths.map((p) => densify(p))
      const objs = pts.map((v) => { const g = new LineSegmentsGeometry(); g.setPositions(pairs(v)); const l = new LineSegments2(g, mat); l.computeLineDistances(); l.renderOrder = 2; this.scene.add(l); return l })
      const dots = pts.map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 12, 10), new THREE.MeshBasicMaterial({ color: colorOf(r), transparent: true, opacity: 0 })); this.scene.add(m); return m })
      this.routes.set(r.id, { objs, dots, pts, mat, o: 0, want: 1 })
    }
  }
  async setCountry(num: string | null) {
    this.wanted = num; this.setLine(this.hi, NONE)
    if (!num) return
    this.world ??= load<Topology>('geo/countries.json').then((t) => feature(t, t.objects.countries) as unknown as FeatureCollection)
    const w = await this.world.catch(() => { this.world = undefined }), f = w?.features.find((x) => String(x.id).padStart(3, '0') === num)
    if (!f || this.wanted !== num) return
    const g = f.geometry
    this.setLine(this.hi, segs((g.type === 'Polygon' ? g.coordinates : g.type === 'MultiPolygon' ? g.coordinates.flat() : []) as LL[][], 1.0022))
  }
  destroy() { clearTimeout(this.snapTimer); this.setRunning(false); this.ro.disconnect(); this.r.dispose(); this.r.domElement.remove(); this.overlay.replaceChildren() }

  // ---------- drawing
  private lineMat(w: number) { const m = new LineMaterial({ linewidth: w, transparent: true, depthWrite: false }); m.resolution.set(this.host.clientWidth, this.host.clientHeight); this.mats.push(m); return m }
  private line(w: number) { const l = new LineSegments2(new LineSegmentsGeometry(), this.lineMat(w)); l.visible = false; l.renderOrder = 1; l.frustumCulled = false; return l }
  private setLine(l: LineSegments2, p: Float32Array) { l.geometry.dispose(); l.geometry = new LineSegmentsGeometry(); if (p.length) l.geometry.setPositions(p); l.visible = p.length > 0 }

  private drawSnap(s: Snap) {
    this.snap = s
    const w = this.small ? 2048 : 4096, h = w / 2, c = document.createElement('canvas'); c.width = w; c.height = h
    const g = c.getContext('2d')!, tint = THEMES[this.theme || 'bronze'].terr
    for (const { f } of s.shapes) {
      // same power, same colour: colonies match their ruler
      g.fillStyle = tint[hashName(f.properties.s || f.properties.n) % tint.length]; g.globalAlpha = f.properties.b === 1 ? 0.8 : 1
      const ps = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []
      g.beginPath()
      for (const p of ps) for (const ring of p) ring.forEach(([x, y], i) => { const X = ((x + 180) / 360) * w, Y = ((90 - y) / 180) * h; if (i) g.lineTo(X, Y); else g.moveTo(X, Y) })
      g.fill('evenodd')
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4
    const u = this.mat.uniforms
    u.tTerrA.value.dispose(); u.tTerrA.value = u.tTerrB.value; u.tTerrB.value = t; u.uTerrMix.value = reduced() ? 1 : 0
    ;[this.lineA, this.lineB] = [this.lineB, this.lineA]
    this.setLine(this.lineB, s.lines)

    for (const l of this.labels) l.el.remove()
    this.labels = s.shapes.filter((x) => x.area > 8).sort((a, b) => b.area - a.area).slice(0, 90).map((x) => {
      const el = document.createElement('div'); el.className = 'polity'; el.textContent = x.f.properties.n
      el.style.fontSize = `${THREE.MathUtils.clamp(9 + Math.sqrt(x.area) * 0.19, 11, 21)}px`
      this.overlay.prepend(el)
      const [lon, lat] = anchor(x)
      return { el, pos: toVec(lat, lon, 1.001), area: x.area, w: el.offsetWidth }
    })
    this.lastLayout = 0
  }

  private frame = () => {
    this.raf = requestAnimationFrame(this.frame)
    const dt = Math.min(this.clock.getDelta(), 0.05), u = this.mat.uniforms, now = performance.now()
    if (this.fly) {
      const f = this.fly; f.t = Math.min(1, f.t + (dt * 1000) / f.dur)
      const k = ease(f.t), v = toLatLon(slerp(f.a, f.b, k)); this.lat = v.lat; this.lon = v.lon
      this.dist = f.d0 + (f.d1 - f.d0) * k + Math.sin(k * Math.PI) * f.a.angleTo(f.b) * 0.55
      if (f.t === 1) this.fly = null
    } else if (!this.ptrs.size) {
      this.lon -= this.vel.x * dt + this.spin * dt; this.lat = THREE.MathUtils.clamp(this.lat + this.vel.y * dt, -82, 82)
      const damp = Math.pow(0.035, dt); this.vel.x *= damp; this.vel.y *= damp
    }
    this.shift.x += (this.shift.tx - this.shift.x) * Math.min(1, dt * 5); this.shift.y += (this.shift.ty - this.shift.y) * Math.min(1, dt * 5)
    const w = this.host.clientWidth, h = this.host.clientHeight
    this.cam.setViewOffset(w, h, this.shift.x, this.shift.y, w, h)
    this.cam.position.copy(toVec(this.lat, this.lon, this.dist)); this.cam.lookAt(0, 0, 0); this.cam.updateMatrixWorld()

    u.uFlood.value = Math.min(1, u.uFlood.value + dt / 1.5)
    u.uTerrMix.value = Math.min(1, u.uTerrMix.value + dt * 3.2)
    u.uTerrOn.value += (this.terrOn - u.uTerrOn.value) * Math.min(1, dt * 6)
    u.uIce.value += (this.iceTarget - u.uIce.value) * Math.min(1, dt * 3); u.uLava.value += (this.lavaTarget - u.uLava.value) * Math.min(1, dt * 3)
    this.lineB.material.opacity = 0.5 * u.uTerrMix.value * u.uTerrOn.value; this.lineA.material.opacity = 0.5 * (1 - u.uTerrMix.value) * u.uTerrOn.value
    if (u.uTerrMix.value === 1) this.lineA.visible = false
    if (this.path.visible) { const g = this.path.geometry as LineSegmentsGeometry, n = g.attributes.instanceStart.count; this.pathGrow = Math.min(n, this.pathGrow + dt * 30); g.instanceCount = Math.floor(this.pathGrow) }
    const still = reduced()
    for (const r of this.routes.values()) {
      r.o += (r.want - r.o) * Math.min(1, dt * 4); r.mat.opacity = r.o * 0.95; if (!still) r.mat.dashOffset -= dt * 0.03
      r.objs.forEach((o) => { o.visible = r.o > 0.02 })
      r.dots.forEach((d, i) => {
        const p = r.pts[i], t = still ? 0.5 : (now / (p.length * 75) + i * 0.37) % 1, x = t * (p.length - 1), k = Math.floor(x)
        d.visible = r.o > 0.02; d.position.copy(p[k]).lerp(p[Math.min(k + 1, p.length - 1)], x - k); (d.material as THREE.MeshBasicMaterial).opacity = r.o * Math.min(1, Math.sin(t * Math.PI) * 5)
      })
    }
    this.r.render(this.scene, this.cam)
    this.layout(now)
  }

  private v = new THREE.Vector3()
  private project(p: THREE.Vector3) {
    // visible if the point is on our side of the horizon
    const vis = p.dot(this.cam.position) > 1.0
    this.v.copy(p).project(this.cam)
    return { x: ((this.v.x + 1) / 2) * this.host.clientWidth, y: ((1 - this.v.y) / 2) * this.host.clientHeight, vis }
  }
  private layout(now: number) {
    const relayout = now - this.lastLayout > 180
    const boxes: [number, number, number, number][] = []
    const hits = (b: [number, number, number, number]) => boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])
    const items = [...this.pins.values()]
    if (relayout) { this.lastLayout = now; items.sort((a, b) => Number(b.el.hasAttribute('data-active')) - Number(a.el.hasAttribute('data-active')) || a.pin.rank - b.pin.rank) }
    let photos = 0
    for (const p of items) {
      const { x, y, vis } = this.project(p.pos)
      p.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      if (!relayout) continue
      p.el.classList.toggle('hid', !vis)
      if (!vis) continue
      const s = 25, box: [number, number, number, number] = [x - s, y - s, x + s, y + s]
      const mode = (p.pin.big || p.el.hasAttribute('data-active') || photos < (this.small ? 7 : 14)) && !hits(box) ? 'photo' : 'dot'
      if (mode === 'photo') { boxes.push(box); photos++ } else boxes.push([x - 7, y - 7, x + 7, y + 7])
      if (mode !== p.mode) { p.mode = mode; p.el.dataset.mode = mode }
    }
    const show = this.terrOn > 0
    for (const l of this.labels) {
      const { x, y, vis } = this.project(l.pos)
      l.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`
      if (!relayout) continue
      const px = (Math.sqrt(l.area) * 0.0175 * this.host.clientHeight) / (this.dist * 0.573)
      const box: [number, number, number, number] = [x - l.w / 2 - 4, y - 9, x + l.w / 2 + 4, y + 9]
      const ok = show && vis && l.w < px * 1.7 && !hits(box)
      if (ok) boxes.push(box)
      l.el.classList.toggle('on', ok)
    }
  }

  // ---------- input
  private resize() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1
    this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.fov = w < h ? 32 * Math.min(1.75, (h / w) * 0.95) : 32; this.cam.updateProjectionMatrix()
    for (const m of this.mats) m.resolution.set(w, h)
  }
  private ground(cx: number, cy: number) {
    const b = this.host.getBoundingClientRect(), ray = new THREE.Raycaster()
    ray.setFromCamera(new THREE.Vector2(((cx - b.left) / b.width) * 2 - 1, 1 - ((cy - b.top) / b.height) * 2), this.cam)
    const p = ray.ray.intersectSphere(new THREE.Sphere(new THREE.Vector3(), 1), new THREE.Vector3())
    return p && toLatLon(p)
  }
  private listen() {
    const c = this.r.domElement
    c.style.touchAction = 'none'
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); this.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.fly = null; this.vel.x = this.vel.y = 0; if (this.ptrs.size === 1) this.moved = 0; this.pinch = 0; this.onHover?.(null) })
    c.addEventListener('pointermove', (e) => {
      const p = this.ptrs.get(e.pointerId)
      if (!p) { this.hover(e); return }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY
      if (this.ptrs.size === 2) {
        const [a, b] = [...this.ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (this.pinch) this.dist = THREE.MathUtils.clamp((this.dist * this.pinch) / d, 1.7, 7.5)
        this.pinch = d; this.moved = 99; return
      }
      this.moved += Math.abs(dx) + Math.abs(dy)
      const k = ((this.dist - 1) * this.cam.fov * 1.05) / this.host.clientHeight, kx = k / Math.max(0.35, Math.cos(this.lat * D2R))
      this.lon -= dx * kx; this.lat = THREE.MathUtils.clamp(this.lat + dy * k, -82, 82)
      if (!reduced()) { this.vel.x = dx * kx * 45; this.vel.y = dy * k * 45 }
    })
    const up = (e: PointerEvent) => {
      if (!this.ptrs.delete(e.pointerId) || e.type !== 'pointerup' || this.moved > 6) return
      const g = this.ground(e.clientX, e.clientY)
      if (g) this.onGround?.(g.lat, g.lon, this.polityAt(g.lat, g.lon))
    }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up)
    c.addEventListener('pointerleave', () => this.onHover?.(null))
    this.host.addEventListener('wheel', (e) => { e.preventDefault(); this.fly = null; this.dist = THREE.MathUtils.clamp(this.dist * Math.exp(e.deltaY * 0.0009), 1.7, 7.5) }, { passive: false })
  }
  private lastHover = 0
  private hover(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || performance.now() - this.lastHover < 60 || !this.terrOn) return
    this.lastHover = performance.now()
    const g = this.ground(e.clientX, e.clientY), polity = g && this.polityAt(g.lat, g.lon)
    this.onHover?.(polity ? { x: e.clientX, y: e.clientY, polity } : null)
  }
}

function slerp(a: THREE.Vector3, b: THREE.Vector3, t: number) {
  const w = a.angleTo(b)
  if (w < 1e-5) return b.clone()
  const s = Math.sin(w) || 1e-5
  return a.clone().multiplyScalar(Math.sin((1 - t) * w) / s).add(b.clone().multiplyScalar(Math.sin(t * w) / s))
}
function pairs(v: THREE.Vector3[]) { const o = new Float32Array((v.length - 1) * 6); for (let i = 1; i < v.length; i++) o.set([v[i - 1].x, v[i - 1].y, v[i - 1].z, v[i].x, v[i].y, v[i].z], (i - 1) * 6); return o }
function densify(p: LL[]) {
  const out = [toVec(p[0][1], p[0][0], 1.004)]
  for (let i = 1; i < p.length; i++) { const a = toVec(p[i - 1][1], p[i - 1][0]), b = toVec(p[i][1], p[i][0]), n = Math.max(2, Math.ceil(a.angleTo(b) * 30)); for (let k = 1; k <= n; k++) out.push(slerp(a, b, k / n).multiplyScalar(1.004)) }
  return out
}
function segs(lines: LL[][], r: number) {
  const out: number[] = []
  for (const l of lines) for (let i = 1; i < l.length; i++) {
    if (Math.abs(l[i][0] - l[i - 1][0]) > 180) continue
    const a = toVec(l[i - 1][1], l[i - 1][0], r), b = toVec(l[i][1], l[i][0], r)
    out.push(a.x, a.y, a.z, b.x, b.y, b.z)
  }
  return new Float32Array(out)
}
