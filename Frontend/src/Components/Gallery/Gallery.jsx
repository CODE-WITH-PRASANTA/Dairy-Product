import React, { useEffect, useRef, useState } from 'react'
import { FaCamera, FaChevronLeft, FaChevronRight, FaExpandAlt, FaLeaf, FaTimes } from 'react-icons/fa'
import './Gallery.css'

const img = (number) =>
  `https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyImage${number}.webp`

// Change the title or image number so each caption matches its photo
const ITEMS = [
  { title: 'Our Dairy Products', image: img(2) },
  { title: 'Our Happy Cows', image: img(1) },
  { title: 'Healthy Families', image: img(3) },
  { title: 'Pure Milk', image: img(4) },
  { title: 'Fresh Curd', image: img(5) },
  { title: 'Delicious Butter', image: img(6) },
  { title: 'Tasty Cheese', image: img(2) },
  { title: 'Pure Goodness', image: img(1) },
  { title: 'Premium Ghee', image: img(3) },
  { title: 'Our Dairy Farm', image: img(4) },
  { title: 'Green Pastures', image: img(5) },
  { title: 'Healthy Smile', image: img(6) },
  // Page 2
  { title: 'Morning Milking', image: img(1) },
  { title: 'Farm Fresh Paneer', image: img(2) },
  { title: 'Creamy Lassi', image: img(3) },
  { title: 'Quality Testing', image: img(4) },
  { title: 'Careful Packing', image: img(5) },
  { title: 'On the Way to You', image: img(6) },
  { title: 'Our Farmers', image: img(1) },
  { title: 'Fresh Cream', image: img(2) },
  { title: 'Sweet Moments', image: img(3) },
  { title: 'Clean Facility', image: img(4) },
  { title: 'Natural Feed', image: img(5) },
  { title: 'Family Breakfast', image: img(6) },
]

const PER_PAGE = 12
const TOTAL_PAGES = Math.ceil(ITEMS.length / PER_PAGE)

const Gallery = () => {
  const [page, setPage] = useState(1)
  const [active, setActive] = useState(null) // index in ITEMS, null = closed
  const sectionRef = useRef(null)
  const dialogRef = useRef(null)
  const touchX = useRef(null)

  const start = (page - 1) * PER_PAGE
  const visibleItems = ITEMS.slice(start, start + PER_PAGE)
  const isOpen = active !== null
  const current = isOpen ? ITEMS[active] : null

  const goToPage = (next) => {
    if (next < 1 || next > TOTAL_PAGES || next === page) return
    setPage(next)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const close = () => setActive(null)

  // Move through all photos, looping at both ends
  const step = (direction) =>
    setActive((i) => (i === null ? i : (i + direction + ITEMS.length) % ITEMS.length))

  // Open the dialog and lock page scroll while the popup is showing
  useEffect(() => {
    if (!isOpen) return undefined
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const handleTouchEnd = (event) => {
    if (touchX.current === null) return
    const distance = event.changedTouches[0].clientX - touchX.current
    if (Math.abs(distance) > 50) step(distance > 0 ? -1 : 1)
    touchX.current = null
  }

  return (
    <section ref={sectionRef} className="Gallery">
      <div className="Gallery__container">
        <header className="Gallery__header">
          <h1 className="Gallery__title">Our Gallery</h1>
          <span className="Gallery__divider" aria-hidden="true">
            <FaLeaf />
          </span>
          <p className="Gallery__intro">
            Take a look at our farm, our cows and the dairy goodness we bring from
            our family to yours.
          </p>
        </header>

        <ul className="Gallery__grid" key={page}>
          {visibleItems.map(({ title, image }, index) => (
            <li key={title} className="Gallery__card" style={{ '--i': index }}>
              <figure className="Gallery__figure">
                <button
                  type="button"
                  className="Gallery__media"
                  onClick={() => setActive(start + index)}
                  aria-label={`View ${title} full size`}
                >
                  <img src={image} alt={title} className="Gallery__image" loading="lazy" decoding="async" />
                  <span className="Gallery__zoom" aria-hidden="true">
                    <FaExpandAlt />
                  </span>
                </button>
                <figcaption className="Gallery__caption">
                  <FaCamera className="Gallery__camera" aria-hidden="true" />
                  <span>{title}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <nav className="Gallery__pagination" aria-label="Gallery pages">
          <button type="button" className="Gallery__page" onClick={() => goToPage(page - 1)}
            disabled={page === 1} aria-label="Previous page">
            <FaChevronLeft aria-hidden="true" />
          </button>

          {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((number) => (
            <button
              key={number}
              type="button"
              className={number === page ? 'Gallery__page Gallery__page--active' : 'Gallery__page'}
              onClick={() => goToPage(number)}
              aria-label={`Page ${number}`}
              aria-current={number === page ? 'page' : undefined}
            >
              {number}
            </button>
          ))}

          <button type="button" className="Gallery__page" onClick={() => goToPage(page + 1)}
            disabled={page === TOTAL_PAGES} aria-label="Next page">
            <FaChevronRight aria-hidden="true" />
          </button>
        </nav>
      </div>

      {isOpen && (
        <dialog
          ref={dialogRef}
          className="Gallery__lightbox"
          aria-label={current.title}
          onClose={close}
          onKeyDown={handleKeyDown}
        >
          <div
            className="Gallery__stage"
            onClick={(event) => event.target === event.currentTarget && close()}
            onTouchStart={(event) => { touchX.current = event.touches[0].clientX }}
            onTouchEnd={handleTouchEnd}
          >
            <button type="button" className="Gallery__control Gallery__control--close"
              onClick={close} aria-label="Close">
              <FaTimes aria-hidden="true" />
            </button>

            <button type="button" className="Gallery__control Gallery__control--prev"
              onClick={() => step(-1)} aria-label="Previous photo">
              <FaChevronLeft aria-hidden="true" />
            </button>

            <figure className="Gallery__viewer" key={active}>
              <img src={current.image} alt={current.title} className="Gallery__full" />
              <figcaption className="Gallery__fullCaption">
                <span>{current.title}</span>
                <span className="Gallery__count">{active + 1} of {ITEMS.length}</span>
              </figcaption>
            </figure>

            <button type="button" className="Gallery__control Gallery__control--next"
              onClick={() => step(1)} aria-label="Next photo">
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </dialog>
      )}
    </section>
  )
}

export default Gallery