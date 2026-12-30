import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './HomeThree.css'

const BASE_URL = 'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev'
const APP_PATH = '/app'

const FILTERS = ['All products', 'Single jar', 'Combo pack']

// Sample data: replace names, sizes and prices with your real ones.
// "image" is the number in DairyImage1.webp ... DairyImage6.webp
const PRODUCTS = [
  { id: 1, name: 'Pure Desi Ghee', size: '500 ml · glass jar', price: 450, mrp: 550, image: 1, type: 'Single jar' },
  { id: 2, name: 'Desi Ghee Family Combo', size: '500 ml + 250 ml', price: 650, mrp: 820, image: 2, type: 'Combo pack' },
  { id: 3, name: 'Classic Desi Ghee', size: '250 ml · glass jar', price: 240, mrp: 299, image: 3, type: 'Single jar' },
  { id: 4, name: 'Traditional Desi Ghee', size: '500 ml · glass jar', price: 460, mrp: 560, image: 4, type: 'Single jar' },
  { id: 5, name: 'Desi Ghee Duo Pack', size: '500 ml + 200 ml', price: 610, mrp: 760, image: 5, type: 'Combo pack' },
  { id: 6, name: 'Golden Desi Ghee', size: '1000 ml · glass jar', price: 880, mrp: 1100, image: 6, type: 'Single jar' },
  { id: 7, name: 'Daily Desi Ghee', size: '200 ml · glass jar', price: 199, mrp: 240, image: 1, type: 'Single jar' },
  { id: 8, name: 'Festive Ghee Combo', size: '2 jars', price: 720, mrp: 950, image: 2, type: 'Combo pack' },
  { id: 9, name: 'Kitchen Desi Ghee', size: '750 ml · glass jar', price: 670, mrp: 820, image: 6, type: 'Single jar' },
  { id: 10, name: 'Gift Ghee Combo', size: '2 jars', price: 690, mrp: 899, image: 5, type: 'Combo pack' },
]

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`

const HomeThree = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState(FILTERS[0])

  const query = search.trim().toLowerCase()
  const visibleProducts = PRODUCTS.filter(
    (product) =>
      (filter === FILTERS[0] || product.type === filter) &&
      product.name.toLowerCase().includes(query)
  )

  return (
    <section className="HomeThree">
      <div className="HomeThree__container">
        <header className="HomeThree__header">
          <div>
            <p className="HomeThree__tagline">Shop TopLife</p>
            <h2 className="HomeThree__title">Farm fresh favourites.</h2>
          </div>

          <div className="HomeThree__tools">
            <label className="HomeThree__search">
              <svg className="HomeThree__searchIcon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input
                type="search"
                className="HomeThree__input"
                placeholder="Search products"
                aria-label="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <div className="HomeThree__filters">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={
                    filter === item
                      ? 'HomeThree__filter HomeThree__filter--active'
                      : 'HomeThree__filter'
                  }
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </header>

        {visibleProducts.length === 0 ? (
          <p className="HomeThree__empty">
            No products found. Try another name or filter.
          </p>
        ) : (
          <ul className="HomeThree__grid">
            {visibleProducts.map(({ id, name, size, price, mrp, image }) => {
              const discount = Math.round(((mrp - price) / mrp) * 100)

              return (
                <li key={id} className="HomeThree__card">
                  <div className="HomeThree__media">
                    <img
                      src={`${BASE_URL}/DairyImage${image}.webp`}
                      alt={name}
                      className="HomeThree__image"
                      loading="lazy"
                    />
                    <span className="HomeThree__badge">{discount}% OFF</span>
                  </div>

                  <div className="HomeThree__body">
                    <h3 className="HomeThree__name">{name}</h3>
                    <p className="HomeThree__size">{size}</p>

                    <div className="HomeThree__priceRow">
                      <span className="HomeThree__price">{formatPrice(price)}</span>
                      <del className="HomeThree__mrp">{formatPrice(mrp)}</del>
                      <span className="HomeThree__discount">{discount}% off</span>
                    </div>

                    <Link to={APP_PATH} className="HomeThree__button">
                      Order in app <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

export default HomeThree