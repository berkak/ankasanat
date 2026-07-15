const scrollPositions = new Map()

export function saveScrollPosition(key, y) {
  if (key == null) return
  scrollPositions.set(key, y)
}

export function getScrollPosition(key) {
  if (key == null) return undefined
  return scrollPositions.get(key)
}

export function restoreScrollPosition(key) {
  const y = getScrollPosition(key)
  if (y == null) {
    window.scrollTo(0, 0)
    return false
  }

  window.scrollTo(0, y)
  return true
}

export function enableManualScrollRestoration() {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
}
