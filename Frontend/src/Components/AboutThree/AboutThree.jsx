import React, { useEffect, useRef, useState } from 'react'
import { FaUserFriends, FaSeedling, FaTrophy } from 'react-icons/fa'
import './AboutThree.css'

const DURATION_MS = 2000

const JarIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 3h10v3H7zM8 6c0 1.5-3 2-3 5v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8c0-3-3-3.500-3-5" />
    <path d="M8.500 11.500h7v5h-7z" />
  </svg>
)

// "end" is the number to count to. "label" items without a number stay as text.
const STATS = [
  { end: 100, suffix: '%', label: 'Pure Products', Icon: JarIcon },
  { end: 1, suffix: 'M+', decimals: 1, label: 'Happy Customers', Icon: FaUserFriends },
  { end: 50, suffix: '+', label: 'Products Range', Icon: FaSeedling },
  { word: 'Trusted', label: 'Brand', Icon: FaTrophy },
]

const formatValue = ({ end, suffix, decimals = 0 }, progress) => {
  const value = progress === 1 ? end : (end * progress).toFixed(decimals)
  return `${value}${suffix}`
}

const Leaf = ({ side }) => (
  <svg className={`AboutThree__leaf AboutThree__leaf--${side}`} viewBox="0 0 100 100" aria-hidden="true">
    <path className="AboutThree__leafBack" d="M10 95C0 55 15 25 48 8c10 35-2 68-38 87Z" />
    <path className="AboutThree__leafFront" d="M10 95c10-35 40-52 82-48-12 34-42 52-82 48Z" />
    <path className="AboutThree__leafVein" d="M10 95 40 30M10 95l62-35" />
  </svg>
)

const AboutThree = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  // Start once, when the section scrolls into view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Count up, then stop at the final numbers
  useEffect(() => {
    if (!isVisible) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return undefined
    }

    let frame
    let start

    const tick = (now) => {
      start ??= now
      const t = Math.min((now - start) / DURATION_MS, 1)
      setProgress(1 - Math.pow(1 - t, 3))
      if (t < 1) frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={isVisible ? 'AboutThree AboutThree--visible' : 'AboutThree'}
      aria-label="TopLife at a glance"
    >
      <Leaf side="left" />
      <Leaf side="right" />

      <ul className="AboutThree__list">
        {STATS.map((stat, index) => {
          const { label, word, Icon } = stat
          return (
            <li key={label} className="AboutThree__item" style={{ '--i': index }}>
              <span className="AboutThree__icon">
                <Icon aria-hidden="true" />
              </span>
              <strong className="AboutThree__value" aria-label={word || formatValue(stat, 1)}>
                {word || formatValue(stat, progress)}
              </strong>
              <span className="AboutThree__label">{label}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default AboutThree