import React, { useEffect, useLayoutEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const LOGO_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyLogo.webp'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
]

const APP_PATH = '/app'

// Match these thresholds in Topbar.jsx so both bars glide together
const HIDE_TOPBAR_AT = 40
const SHOW_TOPBAR_AT = 12

const isMainScroller = (target) =>
  !target ||
  target === window ||
  target === document ||
  target === document.documentElement ||
  target === document.body ||
  target.id === 'root' ||
  (target.classList && target.classList.contains('App'))

const getScrollTop = (target) => {
  if (
    target &&
    target !== window &&
    target !== document &&
    typeof target.scrollTop === 'number'
  ) {
    return target.scrollTop
  }
  return Math.max(
    window.scrollY || 0,
    document.documentElement.scrollTop || 0,
    document.body.scrollTop || 0,
    document.getElementById('root')?.scrollTop || 0
  )
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { pathname } = useLocation()

  // Smoothly glide up to top: 0 and shrink when Topbar hides
  useLayoutEffect(() => {
    let rafId = null

    const update = (target) => {
      const y = getScrollTop(target)
      setIsScrolled((prev) => (prev ? y > SHOW_TOPBAR_AT : y > HIDE_TOPBAR_AT))
    }

    const onScroll = (e) => {
      if (!isMainScroller(e.target)) return
      const target = e.target
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        update(target)
      })
    }

    update(document)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    return () => {
      window.removeEventListener('scroll', onScroll, true)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Close the mobile menu when the page changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Close with the Escape key, or when the screen becomes desktop size
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)')
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
    const onResize = (e) => e.matches && setIsOpen(false)

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [])

  const linkClass = ({ isActive }) =>
    isActive ? 'Navbar__link Navbar__link--active' : 'Navbar__link'

  return (
    <>
      <div className="Navbar__spacer" aria-hidden="true" />
      <header
        className={[
          'Navbar',
          isScrolled ? 'Navbar--scrolled' : '',
          isOpen ? 'Navbar--open' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="Navbar__container">
          <Link to="/" className="Navbar__logo" aria-label="TopLife home">
            <span className="Navbar__logoRing" aria-hidden="true" />
            <img
              src={LOGO_URL}
              alt="TopLife"
              className="Navbar__logoImage"
              width="1277"
              height="1231"
            />
            <span className="Navbar__logoShine" aria-hidden="true" />
          </Link>

          <nav id="Navbar-menu" className="Navbar__menu" aria-label="Main">
            <ul className="Navbar__list">
              {NAV_LINKS.map(({ label, path }, index) => (
                <li
                  key={path}
                  className="Navbar__item"
                  style={{ '--i': index }}
                >
                  <NavLink
                    to={path}
                    className={linkClass}
                    onClick={() => setIsOpen(false)}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Link
              to={APP_PATH}
              className="Navbar__button Navbar__button--menu"
              onClick={() => setIsOpen(false)}
            >
              Shop in the app <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          <div className="Navbar__actions">
            <Link to={APP_PATH} className="Navbar__button Navbar__button--bar">
              Shop in the app <span aria-hidden="true">↗</span>
            </Link>

            <button
              type="button"
              className="Navbar__toggle"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="Navbar-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className="Navbar__bar" />
              <span className="Navbar__bar" />
              <span className="Navbar__bar" />
            </button>
          </div>
        </div>

        <div
          className="Navbar__overlay"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      </header>
    </>
  )
}

export default Navbar