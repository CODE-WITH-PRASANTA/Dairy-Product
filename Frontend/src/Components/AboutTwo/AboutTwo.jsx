import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './AboutTwo.css'

const IMAGE_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/aboutdairy.webp'

const PARAGRAPHS = [
  'At TopLife, we love good dairy. From milk and curd to paneer, butter and ghee, we want to bring everyday favourites to your family’s table.',
  'We care about freshness, taste and careful handling, so that what you choose for your home is something you can enjoy every day.',
  'Your feedback matters to us. If you have a question or a suggestion, our team is happy to hear from you and help.',
]

const AboutTwo = () => {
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
      className={`AboutTwo ${isVisible ? 'AboutTwo--visible' : ''}`}
    >
      <div className="AboutTwo__container">
        {/* LEFT: CONTENT */}
        <div className="AboutTwo__content">
          <p className="AboutTwo__tagline">Welcome</p>
          <h2 className="AboutTwo__title">About TopLife</h2>

          {PARAGRAPHS.map((text) => (
            <p key={text} className="AboutTwo__text">
              {text}
            </p>
          ))}

          <Link to="/contact" className="AboutTwo__link">
            Get in touch with us
            <span className="AboutTwo__arrow" aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* RIGHT: IMAGE */}
        <figure className="AboutTwo__media">
          <div className="AboutTwo__frame">
            <img
              src={IMAGE_URL}
              alt="TopLife dairy"
              className="AboutTwo__image"
              loading="lazy"
            />
          </div>
          <figcaption className="AboutTwo__caption">TopLife Dairy</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default AboutTwo