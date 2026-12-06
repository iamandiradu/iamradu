import { useEffect, useRef } from 'react'

// Adds `is-drawn` to the element once it scrolls into view, which starts
// the CSS line-drawing animation for everything inside it.
export function useDrawOnView<T extends Element>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Already on screen at load: draw right away instead of waiting for the observer.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('is-drawn')
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-drawn')
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
