export function createPreloadManager(folder, frameCount) {
  const cache = new Map()
  let loading = 0
  let totalLoaded = 0

  function pad(i) {
    return String(i + 1).padStart(3, '0')
  }

  function url(i) {
    return `${folder}ezgif-frame-${pad(i)}.jpg`
  }

  function loadFrame(i) {
    return new Promise((resolve) => {
      if (cache.has(i)) return resolve(cache.get(i))
      const img = new Image()
      img.onload = () => {
        cache.set(i, img)
        loading--
        totalLoaded++
        resolve(img)
      }
      img.onerror = () => {
        loading--
        resolve(null)
        console.warn(`Frame ${i} failed to load`)
      }
      loading++
      img.src = url(i)
    })
  }

  function loadBatch(start, end) {
    const arr = []
    for (let i = start; i <= end && i < frameCount; i++) {
      if (!cache.has(i)) arr.push(loadFrame(i))
    }
    return Promise.allSettled(arr)
  }

  async function init() {
    await loadBatch(0, Math.min(19, frameCount - 1))
    setTimeout(() => loadBatch(20, Math.min(59, frameCount - 1)), 400)
    setTimeout(() => loadBatch(60, frameCount - 1), 1200)
  }

  function getFrame(i) {
    const img = cache.get(i)
    if (img && img.complete && img.naturalWidth > 0) return img
    return null
  }

  function preloadNearby(i, range) {
    const r = range || 3
    for (let j = i - r; j <= i + r; j++) {
      if (j >= 0 && j < frameCount && !cache.has(j)) {
        loadFrame(j)
      }
    }
  }

  function isLoading() {
    return loading > 0
  }

  return { init, getFrame, preloadNearby, loadBatch, isLoading, totalLoaded }
}
