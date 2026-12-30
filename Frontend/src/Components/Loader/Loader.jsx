import React, { useEffect, useState } from 'react'
import './Loader.css'

const LOGO_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyLogo.webp'

const TOTAL_MS = 2000 // full time on screen
const EXIT_MS = 600 // closing animation (part of the 2 seconds)

// Resets only when the page is refreshed or opened again
let hasShown = false

const Loader = () => {
  const [phase, setPhase] = useState(hasShown ? 'done' : 'show')

  useEffect(() => {
    if (hasShown) return undefined

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const leaveTimer = setTimeout(() => setPhase('leave'), TOTAL_MS - EXIT_MS)
    const doneTimer = setTimeout(() => {
      hasShown = true
      root.style.overflow = previousOverflow
      setPhase('done')
    }, TOTAL_MS)

    return () => {
      clearTimeout(leaveTimer)
      clearTimeout(doneTimer)
      root.style.overflow = previousOverflow
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={phase === 'leave' ? 'Loader Loader--leave' : 'Loader'}
      style={{ '--exit': `${EXIT_MS}ms`, '--total': `${TOTAL_MS - EXIT_MS}ms` }}
      role="status"
      aria-label="Loading TopLife Dairy"
    >
      <div className="Loader__content">
        <div className="Loader__emblem">
          <span className="Loader__ring" aria-hidden="true" />
          <span className="Loader__disc" aria-hidden="true" />
          <img
            src={LOGO_URL}
            alt=""
            className="Loader__logo"
            width="1277"
            height="1231"
            fetchpriority="high"
          />
        </div>

        <p className="Loader__name">TopLife Dairy</p>

        <div className="Loader__track" aria-hidden="true">
          <span className="Loader__fill" />
        </div>
      </div>
    </div>
  )
}

export default Loader