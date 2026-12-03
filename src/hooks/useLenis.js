import { useEffect } from 'react'
import Lenis from 'lenis'

let instance = null

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 })
    instance = lenis
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      instance = null
    }
  }, [])
}

export function scrollToId(id, offset) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) instance.scrollTo(el, { offset: offset ?? (id === 'inicio' ? 0 : -12), duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
