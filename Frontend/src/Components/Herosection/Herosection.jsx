import React, { useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './Herosection.css'

const BASE_URL = 'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev'

// To add image 4 and 5, add two more objects to this list
const SLIDES = [
  { image: `${BASE_URL}/DairyHero1.webp`, alt: 'TopLife dairy banner 1' },
  { image: `${BASE_URL}/DairyHero2.webp`, alt: 'TopLife dairy banner 2' },
  { image: `${BASE_URL}/DairyHero3.webp`, alt: 'TopLife dairy banner 3' },
]

// Floating gold lights: left position, size, delay and speed
const SPARKS = [
  { x: 8, size: 6, delay: 0, time: 9 },
  { x: 19, size: 4, delay: 3, time: 11 },
  { x: 33, size: 7, delay: 1.5, time: 12 },
  { x: 47, size: 4, delay: 5, time: 10 },
  { x: 62, size: 5, delay: 2, time: 13 },
  { x: 74, size: 8, delay: 4, time: 11 },
  { x: 86, size: 4, delay: 0.8, time: 9 },
  { x: 94, size: 6, delay: 6, time: 12 },
]

const Herosection = () => {
  const [slide, setSlide] = useState({ active: 0, previous: null })
  const [isPaused, setIsPaused] = useState(false)
  const touchStart = useRef(null)
  const { active, previous } = slide
  const total = SLIDES.length

  const goTo = (index) =>
    setSlide((s) => {
      const next = (index + total) % total
      if (next === s.active) return s
      return { active: next, previous: s.active }
    })

  const next = () => goTo(active + 1)
  const prev = () => goTo(active - 1)

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return
    const distance = e.changedTouches[0].clientX - touchStart.current
    if (distance < -50) next()
    if (distance > 50) prev()
    touchStart.current = null
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <section
      className={isPaused ? 'Herosection Herosection--paused' : 'Herosection'}
      aria-roledescription="carousel"
      aria-label="TopLife highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={handleTouchEnd}
    >
      <h1 className="Herosection__heading">TopLife Dairy Products</h1>

      {SLIDES.map((item, index) => {
        let state = ''
        if (index === active) state = 'Herosection__slide--active'
        else if (index === previous) state = 'Herosection__slide--previous'

        return (
          <div
            key={item.image}
            className={`Herosection__slide ${state}`}
            aria-hidden={index !== active}
          >
            <img src={item.image} alt="" className="Herosection__backdrop" />
            <img src={item.image} alt={item.alt} className="Herosection__image" />
          </div>
        )
      })}

      {/* Gold light that sweeps across on each change */}
      {previous !== null && (
        <span key={active} className="Herosection__beam" aria-hidden="true" />
      )}

      <div className="Herosection__sparks" aria-hidden="true">
        {SPARKS.map(({ x, size, delay, time }) => (
          <span
            key={x}
            className="Herosection__spark"
            style={{
              left: `${x}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: `${time}s`,
            }}
          />
        ))}
      </div>

      {/* Soft blurred fade at the bottom */}
      <div className="Herosection__fade" aria-hidden="true" />

      <button
        type="button"
        className="Herosection__arrow Herosection__arrow--prev"
        onClick={prev}
        aria-label="Previous image"
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="Herosection__arrow Herosection__arrow--next"
        onClick={next}
        aria-label="Next image"
      >
        <FaChevronRight aria-hidden="true" />
      </button>

      <div className="Herosection__dots">
        {SLIDES.map((item, index) => (
          <button
            type="button"
            key={item.image}
            className={`Herosection__dot ${index === active ? 'Herosection__dot--active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === active}
          >
            {index === active && (
              <span className="Herosection__progress" onAnimationEnd={next} />
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

export default Herosection