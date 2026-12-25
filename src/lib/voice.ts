// Reads text aloud with a voice that is stored on the device, so no text is sent to a speech service.
const synth = 'speechSynthesis' in globalThis ? speechSynthesis : null
const pick = () => { const v = synth?.getVoices().filter((x) => x.localService && x.lang.startsWith('en')) ?? []; return v.find((x) => x.lang === 'en-GB') ?? v[0] }
let voice = pick()
const subs = new Set<() => void>()
synth?.addEventListener?.('voiceschanged', () => { voice = pick(); subs.forEach((f) => f()) })
export const canSpeak = () => !!voice
export const onVoices = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
/** Speaks, then calls done. Without a voice it waits about as long as reading takes. Returns a function that stops it. */
export function say(text: string, done?: () => void): () => void {
  let over = false, timer = 0
  const end = () => { if (over) return; over = true; clearTimeout(timer); done?.() }
  const wait = Math.max(4000, text.length * 62)
  if (!synth || !voice) timer = window.setTimeout(end, wait)
  else {
    synth.cancel()
    // long texts are cut into sentences, because some browsers stop after 15 seconds
    const parts = text.match(/[^.!?]+[.!?]*["”’]*\s*/g) ?? [text]
    parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.trim()); u.voice = voice!; u.lang = voice!.lang; u.rate = 0.95; if (i === parts.length - 1) u.onend = end; u.onerror = end; synth.speak(u) })
    timer = window.setTimeout(end, wait * 2.5) // a voice that never reports back must not freeze the tour
  }
  return () => { over = true; clearTimeout(timer); synth?.cancel() }
}
