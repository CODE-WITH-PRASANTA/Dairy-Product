import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './HomeTwo.css'

const BASE_URL = 'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev'
const IMAGE_COUNT = 6 // images are repeated after DairyImage6

// Change each name and path to match your products
const CATEGORIES = [
  { name: 'Milk', slug: 'milk' },
  { name: 'Curd', slug: 'curd' },
  { name: 'Paneer', slug: 'paneer' },
  { name: 'Butter', slug: 'butter' },
  { name: 'Ghee', slug: 'ghee' },
  { name: 'Sweets', slug: 'sweets' },
  { name: 'Cheese', slug: 'cheese' },
  { name: 'Buttermilk', slug: 'buttermilk' },
  { name: 'Lassi', slug: 'lassi' },
  { name: 'Fresh Cream', slug: 'fresh-cream' },
  { name: 'Khoya', slug: 'khoya' },
  { name: 'Flavoured Milk', slug: 'flavoured-milk' },
].map((item, index) => ({
  ...item,
  path: `/categories/${item.slug}`,
  image: `${BASE_URL}/DairyImage${(index % IMAGE_COUNT) + 1}.webp`,
}))

const HomeTwo = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Start the entrance animation when the section scrolls into view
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
      { threshold: 0.1 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`HomeTwo ${isVisible ? 'HomeTwo--visible' : ''}`}
    >
      <div className="HomeTwo__container">
        <header className="HomeTwo__header">
          <div>
            <p className="HomeTwo__tagline">Find your favourites</p>
            <h2 className="HomeTwo__title">Good things for every day.</h2>
          </div>
          <p className="HomeTwo__intro">
            Explore TopLife dairy categories and pick what your family enjoys.
          </p>
        </header>

        <ul className="HomeTwo__grid">
          {CATEGORIES.map(({ name, path, image }, index) => (
            <li key={path} className="HomeTwo__item" style={{ '--i': index }}>
              <Link to={path} className="HomeTwo__card">
                <span className="HomeTwo__circle">
                  <img
                    src={image}
                    alt=""
                    className="HomeTwo__image"
                    loading="lazy"
                  />
                </span>
                <span className="HomeTwo__name">{name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="HomeTwo__footer">
          <Link to="/categories" className="HomeTwo__button">
            View all categories
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomeTwo