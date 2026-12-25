// Reads text aloud with the voices already on the device. Long texts are cut into sentences, because some browsers stop after 15 seconds.
export const canSpeak = 'speechSynthesis' in globalThis
/** Speaks, then calls done. Without a voice it waits about as long as reading takes. Returns a function that stops it. */
export function say(text: string, done?: () => void): () => void {
  let over = false, timer = 0
  const end = () => { if (over) return; over = true; clearTimeout(timer); done?.() }
  const wait = Math.max(4000, text.length * 62)
  if (!canSpeak || !speechSynthesis.getVoices().length) timer = window.setTimeout(end, wait)
  else {
    speechSynthesis.cancel()
    const parts = text.match(/[^.!?]+[.!?]*["”’]*\s*/g) ?? [text]
    parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = 'en-GB'; u.rate = 0.95; if (i === parts.length - 1) u.onend = end; u.onerror = end; speechSynthesis.speak(u) })
    timer = window.setTimeout(end, wait * 2.5) // a voice that never reports back must not freeze the tour
  }
  return () => { over = true; clearTimeout(timer); if (canSpeak) speechSynthesis.cancel() }
}
if (canSpeak) speechSynthesis.getVoices() // asks the browser to load its voices early
