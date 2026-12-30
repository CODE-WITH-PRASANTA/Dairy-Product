import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './HomeFour.css'

const IMAGE_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/aboutdairy.webp'

// Check this text and change it to match your business
const PARAGRAPHS = [
  'At TopLife, we love good dairy. From milk and curd to paneer, butter and ghee, we want to bring everyday favourites to your family’s table.',
  'We care about freshness, taste and careful handling, so that what you choose for your home is something you can enjoy every day.',
  'Your feedback matters to us. If you have a question or a suggestion, our team is happy to hear from you and help.',
]

const HomeFour = () => {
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
      className={`HomeFour ${isVisible ? 'HomeFour--visible' : ''}`}
    >
      <div className="HomeFour__container">
        <figure className="HomeFour__media">
          <div className="HomeFour__frame">
            <img
              src={IMAGE_URL}
              alt="TopLife dairy"
              className="HomeFour__image"
              loading="lazy"
            />
          </div>
          <figcaption className="HomeFour__caption">TopLife Dairy</figcaption>
        </figure>

        <div className="HomeFour__content">
          <p className="HomeFour__tagline">Welcome</p>
          <h2 className="HomeFour__title">About TopLife</h2>

          {PARAGRAPHS.map((text) => (
            <p key={text} className="HomeFour__text">
              {text}
            </p>
          ))}

          <Link to="/about" className="HomeFour__link">
            Read more about TopLife
            <span className="HomeFour__arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomeFour