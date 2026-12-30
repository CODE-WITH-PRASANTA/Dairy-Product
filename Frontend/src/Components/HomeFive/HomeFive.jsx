import React, { useEffect, useRef, useState } from 'react'
import './HomeFive.css'

// Check every line and change it to match what your business really does
const MISSIONS = [
  { tag: 'Care', title: 'Care for cows', text: 'We believe good dairy starts with healthy, well looked after cows.' },
  { tag: 'Tradition', title: 'Honour tradition', text: 'We value the familiar tastes and ways of Indian dairy that families love.' },
  { tag: 'Quality', title: 'Check quality', text: 'We want every TopLife product to meet a standard you can trust.' },
  { tag: 'Lifestyle', title: 'Everyday goodness', text: 'We aim to make wholesome dairy an easy part of your daily meals.' },
  { tag: 'Nature', title: 'Keep it natural', text: 'We respect simple ingredients and the natural taste of good milk.' },
  { tag: 'Farmers', title: 'Support farmers', text: 'We want to grow together with the farmers and communities around us.' },
  { tag: 'Delivery', title: 'Farm to home', text: 'We work to bring dairy to your doorstep fresh, clean and on time.' },
  { tag: 'Simplicity', title: 'Keep it simple', text: 'Clear products, honest information and an easy way to order.' },
]

const HomeFive = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Reveal the cards once when the section scrolls into view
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
      { threshold: 0.08 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`HomeFive ${isVisible ? 'HomeFive--visible' : ''}`}
    >
      <div className="HomeFive__container">
        <header className="HomeFive__header">
          <div>
            <p className="HomeFive__tagline">Our mission</p>
            <h2 className="HomeFive__title">Guided by care. Rooted in nature.</h2>
          </div>
          <p className="HomeFive__intro">
            TopLife’s mission brings together care, tradition, quality and a
            farm-to-home approach to everyday dairy.
          </p>
        </header>

        <ul className="HomeFive__grid">
          {MISSIONS.map(({ tag, title, text }, index) => (
            <li key={title} className="HomeFive__item" style={{ '--i': index }}>
              <article className="HomeFive__card">
                <p className="HomeFive__label">
                  {String(index + 1).padStart(2, '0')} / {tag}
                </p>
                <h3 className="HomeFive__heading">{title}</h3>
                <p className="HomeFive__text">{text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default HomeFive