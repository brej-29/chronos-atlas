// A quiet soundscape for each era, made live in the browser: wind or water, a low drone and a few plucked notes.
type Mix = { noise: [type: BiquadFilterType, freq: number, gain: number, swell: number]; drone: [hz: number, gain: number]; notes?: { scale: number[]; every: number; wave: OscillatorType; ring: number } }
const MIX: Record<string, Mix> = {
  deep: { noise: ['lowpass', 110, 0.5, 0.05], drone: [38, 0.16] },
  stone: { noise: ['bandpass', 420, 0.13, 0.09], drone: [65, 0.03], notes: { scale: [392, 440, 523, 587, 698], every: 5, wave: 'sine', ring: 2.2 } },
  farm: { noise: ['bandpass', 900, 0.05, 0.12], drone: [98, 0.03], notes: { scale: [294, 330, 392, 440, 494], every: 3.6, wave: 'triangle', ring: 1.4 } },
  bronze: { noise: ['lowpass', 520, 0.13, 0.13], drone: [73, 0.045], notes: { scale: [294, 311, 370, 392, 440, 466], every: 3, wave: 'triangle', ring: 1.5 } },
  classical: { noise: ['lowpass', 700, 0.07, 0.1], drone: [82, 0.03], notes: { scale: [330, 370, 392, 494, 554, 659], every: 2.4, wave: 'triangle', ring: 1.8 } },
  medieval: { noise: ['bandpass', 300, 0.05, 0.06], drone: [73, 0.07], notes: { scale: [587, 659, 698, 880], every: 5.5, wave: 'sine', ring: 4.5 } },
  exploration: { noise: ['lowpass', 620, 0.24, 0.16], drone: [55, 0.03], notes: { scale: [294, 349, 392, 440, 523], every: 4.4, wave: 'triangle', ring: 1.8 } },
  industrial: { noise: ['bandpass', 760, 0.07, 1.5], drone: [49, 0.07], notes: { scale: [262, 311, 392, 415], every: 5.5, wave: 'triangle', ring: 2 } },
  world: { noise: ['bandpass', 1500, 0.02, 0.2], drone: [58, 0.06], notes: { scale: [220, 262, 311, 349, 440], every: 4, wave: 'sine', ring: 3 } },
  digital: { noise: ['lowpass', 260, 0.05, 0.08], drone: [87, 0.05], notes: { scale: [523, 659, 784, 988, 1175], every: 2.2, wave: 'sine', ring: 2.6 } },
}
let ctx: AudioContext | null = null, master: GainNode, hiss: AudioBuffer, layer: { era: string; stop: () => void } | null = null

function build(era: string) {
  const c = ctx!, m = MIX[era], out = c.createGain(), t = c.currentTime
  out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(1, t + 2.5); out.connect(master)
  const src = c.createBufferSource(); src.buffer = hiss; src.loop = true
  const f = c.createBiquadFilter(); f.type = m.noise[0]; f.frequency.value = m.noise[1]
  const g = c.createGain(); g.gain.value = m.noise[2] * 0.6
  const lfo = c.createOscillator(), depth = c.createGain(); lfo.frequency.value = m.noise[3]; depth.gain.value = m.noise[2] * 0.4
  lfo.connect(depth).connect(g.gain); src.connect(f).connect(g).connect(out)
  const drones = [1, 1.5, 2.003].map((k, i) => { const o = c.createOscillator(), v = c.createGain(); o.frequency.value = m.drone[0] * k; v.gain.value = m.drone[1] / (i + 1); o.connect(v).connect(out); return o })
  const live = [src, lfo, ...drones]; live.forEach((x) => x.start())
  let timer = 0
  const pluck = () => {
    const n = m.notes!, o = c.createOscillator(), v = c.createGain(), at = c.currentTime + 0.02
    o.type = n.wave; o.frequency.value = n.scale[Math.floor(Math.random() * n.scale.length)] / (Math.random() < 0.3 ? 2 : 1)
    v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(0.055, at + 0.03); v.gain.exponentialRampToValueAtTime(0.0002, at + n.ring)
    o.connect(v).connect(out); o.start(at); o.stop(at + n.ring)
    timer = window.setTimeout(pluck, n.every * 1000 * (0.45 + Math.random() * 1.1))
  }
  if (m.notes) timer = window.setTimeout(pluck, 1500)
  return { era, stop: () => { clearTimeout(timer); const e = c.currentTime; out.gain.cancelScheduledValues(e); out.gain.setValueAtTime(out.gain.value, e); out.gain.linearRampToValueAtTime(0, e + 2); setTimeout(() => { live.forEach((x) => x.stop()); out.disconnect() }, 2200) } }
}
/** Call from a click: browsers only allow sound after one. */
export function playEra(era: string | null) {
  if (era === (layer?.era ?? null)) return
  layer?.stop(); layer = null
  if (!era || !MIX[era]) return
  if (!ctx) {
    ctx = new AudioContext(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination)
    hiss = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    document.addEventListener('visibilitychange', () => { void (document.hidden ? ctx!.suspend() : ctx!.resume()) })
  }
  void ctx.resume(); layer = build(era)
}
/** Quieter while a voice is reading. */
export const duck = (on: boolean) => { if (ctx) master.gain.setTargetAtTime(on ? 0.16 : 0.55, ctx.currentTime, 0.4) }
