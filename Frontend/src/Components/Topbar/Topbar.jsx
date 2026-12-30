import React, { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FaPhoneAlt, FaYoutube, FaInstagram, FaFacebookF } from 'react-icons/fa'
import './Topbar.css'

// Replace with your real number and page links
const PHONE_DISPLAY = '+91 00000 00000'
const PHONE_LINK = '+910000000000'

const SOCIAL_LINKS = [
  { name: 'YouTube', url: 'https://www.youtube.com/', Icon: FaYoutube },
  { name: 'Instagram', url: 'https://www.instagram.com/', Icon: FaInstagram },
  { name: 'Facebook', url: 'https://www.facebook.com/', Icon: FaFacebookF },
]

// Keep these the same as in Navbar.jsx so both bars stay in sync
const HIDE_TOPBAR_AT = 40
const SHOW_TOPBAR_AT = 12

const isMainScroller = (target) =>
  target === document ||
  target === window ||
  target === document.documentElement ||
  target === document.body ||
  target?.id === 'root' ||
  Boolean(target?.classList?.contains('App'))

const getScrollTop = () =>
  Math.max(
    window.scrollY || 0,
    document.body.scrollTop || 0,
    document.getElementById('root')?.scrollTop || 0,
    document.querySelector('.App')?.scrollTop || 0
  )

const Topbar = () => {
  const barRef = useRef(null)
  const [isHidden, setIsHidden] = useState(false)
  const { pathname } = useLocation()

  // Share the real height so the Navbar sits flush underneath
  useLayoutEffect(() => {
    const el = barRef.current
    if (!el) return undefined

    const root = document.documentElement
    const updateHeight = () => {
      if (el.offsetHeight > 0) {
        root.style.setProperty('--topbar-h', `${el.offsetHeight}px`)
      }
    }

    updateHeight()

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateHeight)
        : null
    observer?.observe(el)
    window.addEventListener('resize', updateHeight, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateHeight)
      root.style.setProperty('--topbar-h', '0px')
    }
  }, [])

  // Hide after scrolling down; two thresholds prevent flicker
  useLayoutEffect(() => {
    let rafId = null

    const update = () => {
      rafId = null
      const y = getScrollTop()
      setIsHidden((prev) => y > (prev ? SHOW_TOPBAR_AT : HIDE_TOPBAR_AT))
    }

    const onScroll = (e) => {
      if (isMainScroller(e.target) && rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    return () => {
      window.removeEventListener('scroll', onScroll, true)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [pathname]) // re-check after every page change

  return (
    <>
      <div className="Topbar__spacer" aria-hidden="true" />
      <div ref={barRef} className={isHidden ? 'Topbar Topbar--hidden' : 'Topbar'}>
        <div className="Topbar__container">
          <a href={`tel:${PHONE_LINK}`} className="Topbar__phone" aria-label={`Call us on ${PHONE_DISPLAY}`}>
            <span className="Topbar__phoneIcon">
              <FaPhoneAlt aria-hidden="true" />
            </span>
            <span className="Topbar__phoneLabel">Call us</span>
            <span>{PHONE_DISPLAY}</span>
          </a>

          <p className="Topbar__message">Welcome to TopLife Dairy</p>

          <ul className="Topbar__socials">
            {SOCIAL_LINKS.map(({ name, url, Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  className={`Topbar__social Topbar__social--${name.toLowerCase()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`TopLife on ${name}`}
                  title={name}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Topbar