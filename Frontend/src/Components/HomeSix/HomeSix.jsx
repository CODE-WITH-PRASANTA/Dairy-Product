import React, { useEffect, useRef, useState } from 'react'
import './HomeSix.css'

const APP_IMAGE =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/MobileViewDairy.webp'

// Set to true if the image already shows a phone body around the screen
const IMAGE_HAS_PHONE_FRAME = false

// Replace with your real app store links
const PLAY_STORE_URL = 'https://play.google.com/store'
const APP_STORE_URL = 'https://www.apple.com/app-store/'

const FEATURES = ['Explore the full range', 'Check availability', 'Order in the app']

const STORES = [
  {
    small: 'Get it on',
    big: 'Google Play',
    url: PLAY_STORE_URL,
    icon: 'M5 3.5v17L19.5 12 5 3.5z',
  },
  {
    small: 'Download on the',
    big: 'App Store',
    url: APP_STORE_URL,
    icon: 'M11 3h2v10l3.5-3.5 1.4 1.4L12 16.8l-5.9-5.9 1.4-1.4L11 13V3zM5 19h14v2H5z',
  },
]

const HomeSix = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Animate once when the section scrolls into view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`HomeSix ${isVisible ? 'HomeSix--visible' : ''}`}
    >
      <div className="HomeSix__container">
        <div className="HomeSix__content">
          <p className="HomeSix__tagline">Discover TopLife</p>
          <h2 className="HomeSix__title">Everyday shopping, made easy.</h2>
          <p className="HomeSix__text">
            Use the TopLife app to explore our dairy range, check what is
            available and place your order from your phone.
          </p>

          <ul className="HomeSix__features">
            {FEATURES.map((feature) => (
              <li key={feature} className="HomeSix__feature">
                <span className="HomeSix__check" aria-hidden="true">✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="HomeSix__stores">
            {STORES.map(({ small, big, url, icon }) => (
              <a
                key={big}
                href={url}
                className="HomeSix__store"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="HomeSix__storeIcon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <span className="HomeSix__storeText">
                  <span className="HomeSix__storeSmall">{small}</span>
                  <span className="HomeSix__storeBig">{big}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="HomeSix__visual">
          <span className="HomeSix__glow" aria-hidden="true" />
          <div
            className={
              IMAGE_HAS_PHONE_FRAME
                ? 'HomeSix__phone HomeSix__phone--plain'
                : 'HomeSix__phone'
            }
          >
            <img
              src={APP_IMAGE}
              alt="TopLife app home screen"
              className="HomeSix__image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeSix