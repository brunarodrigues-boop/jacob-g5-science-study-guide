// GitHub Pages build: no server-side analytics. Progress lives in localStorage only.
export function track() {}

const KEY = 'jacob-g5-progress'
export function getProgress() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}
export function setLessonResult(num, score, total) {
  const p = getProgress()
  const prev = p[num]
  if (!prev || score > prev.score) p[num] = { score, total, at: Date.now() }
  localStorage.setItem(KEY, JSON.stringify(p))
}
