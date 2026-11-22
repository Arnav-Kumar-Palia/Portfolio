import { useCallback, useEffect, useState } from 'react'

const THEME_KEY = 'theme'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function readInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/** Dark/light theme, persisted per visitor and applied to <html data-theme>. */
export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#07080c' : '#f6f6f1')
  }, [theme])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  return [theme, toggle]
}

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}

/** Types and erases each word in turn. Shows the first word statically for reduced motion. */
export function useTypewriter(words, { typeMs = 70, eraseMs = 35, holdMs = 1700 } = {}) {
  const [reduced] = useState(prefersReducedMotion)
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(() => (reduced ? words[0] : ''))
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (reduced) return undefined
    const word = words[index % words.length]
    const full = !erasing && text === word
    const empty = erasing && text === ''
    const delay = full ? holdMs : empty ? 350 : erasing ? eraseMs : typeMs

    const timer = setTimeout(() => {
      if (full) setErasing(true)
      else if (empty) {
        setErasing(false)
        setIndex((i) => i + 1)
      } else {
        setText(erasing ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [text, erasing, index, words, reduced, typeMs, eraseMs, holdMs])

  return text
}

/** Years elapsed since an ISO date, floored. */
export function yearsSince(isoDate) {
  const ms = Date.now() - new Date(isoDate).getTime()
  return Math.max(0, Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000)))
}

/** Pointer-follow spotlight: sets --mx / --my on the hovered element. */
export function trackPointer(event) {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
