import React, { useEffect, useRef, useState } from 'react'
import {
  FaFilter, FaSlidersH, FaThLarge, FaList, FaShoppingCart, FaHeart,
  FaRegHeart, FaTruck, FaChevronLeft, FaChevronRight, FaTimes, FaCheck,
} from 'react-icons/fa'
import './ShopMain.css'

const IMAGE_BASE = 'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev'
const image = (n) => `${IMAGE_BASE}/DairyImage${n}.webp`

const PAGE_SIZE = 8

// Sample products: change names, sizes, prices and images to match your stock
const PRODUCTS = [
  { id: 1, name: 'Pure Desi Ghee', size: '500 ml • Glass Jar', price: 450, mrp: 550, category: 'Desi Ghee', img: image(1), best: true },
  { id: 2, name: 'Desi Ghee Family Combo', size: '500 ml + 250 ml', price: 650, mrp: 820, category: 'Family Combo', img: image(2), best: true },
  { id: 3, name: 'Classic Desi Ghee', size: '250 ml • Glass Jar', price: 240, mrp: 299, category: 'Desi Ghee', img: image(3) },
  { id: 4, name: 'Traditional Desi Ghee', size: '500 ml • Glass Jar', price: 460, mrp: 560, category: 'Traditional Ghee', img: image(4) },
  { id: 5, name: 'Desi Ghee Duo Pack', size: '500 ml + 200 ml', price: 610, mrp: 760, category: 'Combo Packs', img: image(5) },
  { id: 6, name: 'Cow Ghee', size: '1 Ltr • Glass Jar', price: 720, mrp: 870, category: 'Desi Ghee', img: image(6), best: true },
  { id: 7, name: 'A2 Desi Ghee', size: '500 ml • Glass Jar', price: 480, mrp: 630, category: 'Desi Ghee', img: image(1), isNew: true },
  { id: 8, name: 'Bilona Desi Ghee', size: '500 ml • Glass Jar', price: 590, mrp: 770, category: 'Traditional Ghee', img: image(2), isNew: true },
  { id: 9, name: 'Fresh Paneer', size: '200 g • Pack', price: 90, mrp: 100, category: 'Dairy Products', img: image(3) },
  { id: 10, name: 'Fresh Curd', size: '500 g • Cup', price: 55, mrp: 60, category: 'Dairy Products', img: image(4) },
  { id: 11, name: 'Table Butter', size: '500 g • Pack', price: 270, mrp: 300, category: 'Dairy Products', img: image(5) },
  { id: 12, name: 'Ghee Gift Box', size: '3 × 200 ml', price: 699, mrp: 899, category: 'Others', img: image(6), isNew: true },
]

const CATEGORIES = [
  'All Products', 'Desi Ghee', 'Combo Packs', 'Dairy Products',
  'Traditional Ghee', 'Family Combo', 'Others',
]

const PRICES = [
  { label: 'All prices', min: 0, max: Infinity },
  { label: '₹0 – ₹200', min: 0, max: 200 },
  { label: '₹201 – ₹400', min: 201, max: 400 },
  { label: '₹401 – ₹600', min: 401, max: 600 },
  { label: '₹601+', min: 601, max: Infinity },
]

const discount = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100)

const OFFERS = [
  { key: 'sale', label: 'Sale (20% Off or more)', test: (p) => discount(p) >= 20 },
  { key: 'best', label: 'Best Seller', test: (p) => p.best },
  { key: 'new', label: 'New Arrival', test: (p) => p.isNew },
]

const SORTS = {
  popular: { label: 'Popularity', fn: () => 0 },
  low: { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  off: { label: 'Biggest Discount', fn: (a, b) => discount(b) - discount(a) },
}

const behavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

// Height of the fixed/sticky navbar, measured so the sidebar stops right under it
const getNavbarBottom = (page) => {
  const candidates = document.querySelectorAll(
    'header, nav, [class*="navbar" i], [class*="header" i]',
  )
  let bottom = 0
  candidates.forEach((element) => {
    if (page.contains(element)) return
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      const { position } = window.getComputedStyle(node)
      if (position === 'fixed' || position === 'sticky') {
        const rect = element.getBoundingClientRect()
        const atTop = rect.top <= 5 && rect.bottom > 0 && rect.height < window.innerHeight / 2
        if (atTop) bottom = Math.max(bottom, rect.bottom)
        break
      }
    }
  })
  return Math.round(bottom)
}

const ShopMain = ({ onAddToCart }) => {
  const [category, setCategory] = useState('All Products')
  const [price, setPrice] = useState(0)
  const [offers, setOffers] = useState([])
  const [sort, setSort] = useState('popular')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [wishlist, setWishlist] = useState([])
  const [added, setAdded] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const resultsRef = useRef(null)
  const pageRef = useRef(null)

  // A parent with "overflow: hidden" stops position: sticky from working.
  // Swap it for "clip" (looks the same) while this page is open.
  useEffect(() => {
    const changed = []
    for (let node = pageRef.current.parentElement; node; node = node.parentElement) {
      const style = window.getComputedStyle(node)
      ;['overflowX', 'overflowY'].forEach((key) => {
        if (style[key] === 'hidden') changed.push([node, key, node.style[key]])
      })
    }
    changed.forEach(([node, key]) => { node.style[key] = 'clip' })
    return () => changed.forEach(([node, key, value]) => { node.style[key] = value })
  }, [])

  // Keep --sticky-top equal to the navbar's bottom edge
  useEffect(() => {
    const page = pageRef.current
    let frame = 0
    const update = () => {
      frame = 0
      page.style.setProperty('--sticky-top', `${getNavbarBottom(page)}px`)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    document.addEventListener('transitionend', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('transitionend', schedule)
    }
  }, [])

  // Mobile filter drawer: lock page scroll and close with Escape
  useEffect(() => {
    if (!drawerOpen) return undefined
    const previous = document.body.style.overflowY
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false)
    const onResize = () => window.innerWidth > 899 && setDrawerOpen(false)
    document.body.style.overflowY = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflowY = previous
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [drawerOpen])

  const filtered = PRODUCTS.filter(
    (p) =>
      (category === 'All Products' || p.category === category) &&
      p.price >= PRICES[price].min &&
      p.price <= PRICES[price].max &&
      offers.every((key) => OFFERS.find((o) => o.key === key).test(p)),
  ).sort(SORTS[sort].fn)

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const start = (page - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  const change = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const toggle = (list, value) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value]

  const goToPage = (next) => {
    setPage(next)
    resultsRef.current?.scrollIntoView({ behavior: behavior() })
  }

  const addToCart = (product) => {
    setAdded((list) => (list.includes(product.id) ? list : [...list, product.id]))
    onAddToCart?.(product) // connect this to your cart
  }

  const clearAll = () => {
    setCategory('All Products')
    setPrice(0)
    setOffers([])
    setPage(1)
  }

  return (
    <main className="Shop" ref={pageRef}>
      <header className="Shop__hero">
        <span className="Shop__eyebrow">Our Shop</span>
        <h1>Shop Fresh <em>Dairy &amp; Ghee</em></h1>
        <p>
          Pick your favourites from TopLife: desi ghee, family combos and
          everyday dairy, brought from our shelves to your home.
        </p>
      </header>

      <div className="Shop__container Shop__layout">
        <div
          className={`Shop__overlay${drawerOpen ? ' is-open' : ''}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        <aside className={`Shop__sidebar${drawerOpen ? ' is-open' : ''}`} aria-label="Product filters">
          <div className="Shop__sideHead">
            <h2><FaFilter aria-hidden="true" /> Filter Products</h2>
            <FaSlidersH className="Shop__sideIcon" aria-hidden="true" />
            <button type="button" className="Shop__close" onClick={() => setDrawerOpen(false)} aria-label="Close filters">
              <FaTimes aria-hidden="true" />
            </button>
          </div>

          <div className="Shop__sideBody">
            <fieldset>
              <legend>Categories</legend>
              {CATEGORIES.map((c) => (
                <label key={c}>
                  <input type="radio" name="category" checked={category === c} onChange={() => change(setCategory)(c)} />
                  {c}
                </label>
              ))}
            </fieldset>

            <fieldset className="Shop__prices">
              <legend>Price Range</legend>
              {PRICES.map((range, i) => (
                <label key={range.label}>
                  <input type="radio" name="price" checked={price === i} onChange={() => change(setPrice)(i)} />
                  {range.label}
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Offers</legend>
              {OFFERS.map(({ key, label }) => (
                <label key={key}>
                  <input type="checkbox" checked={offers.includes(key)} onChange={() => change(setOffers)(toggle(offers, key))} />
                  {label}
                </label>
              ))}
            </fieldset>

            <button type="button" className="Shop__clear" onClick={clearAll}>Clear all filters</button>

            <div className="Shop__delivery">
              <FaTruck aria-hidden="true" />
              <p><strong>Free Home Delivery</strong>On orders above ₹999</p>
            </div>
          </div>
        </aside>

        <section className="Shop__results" ref={resultsRef} aria-label="Products">
          <div className="Shop__toolbar">
            <p className="Shop__count" role="status">
              {filtered.length
                ? `Showing ${start + 1}–${start + visible.length} of ${filtered.length} products`
                : 'No products found'}
            </p>

            <div className="Shop__tools">
              <button type="button" className="Shop__filterButton" onClick={() => setDrawerOpen(true)}>
                <FaFilter aria-hidden="true" /> Filters
              </button>
              <select value={sort} onChange={(e) => change(setSort)(e.target.value)} aria-label="Sort products">
                {Object.entries(SORTS).map(([key, { label }]) => (
                  <option key={key} value={key}>Sort by: {label}</option>
                ))}
              </select>
              <div className="Shop__views">
                <button type="button" onClick={() => setView('grid')} aria-pressed={view === 'grid'} aria-label="Grid view">
                  <FaThLarge aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} aria-label="List view">
                  <FaList aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <ul className={`Shop__grid Shop__grid--${view}`}>
            {visible.map((p) => {
              const liked = wishlist.includes(p.id)
              const inCart = added.includes(p.id)
              return (
                <li key={p.id} className="Shop__card">
                  <div className="Shop__media">
                    <img src={p.img} alt={p.name} loading="lazy" />
                    <span className="Shop__badge">{discount(p)}% OFF</span>
                    <button
                      type="button"
                      className="Shop__like"
                      onClick={() => setWishlist((list) => toggle(list, p.id))}
                      aria-pressed={liked}
                      aria-label={`Save ${p.name} to wishlist`}
                    >
                      {liked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
                    </button>
                  </div>

                  <div className="Shop__info">
                    <h3>{p.name}</h3>
                    <p className="Shop__size">{p.size}</p>
                    <p className="Shop__price">
                      <strong>₹{p.price}</strong>
                      <del>₹{p.mrp}</del>
                    </p>
                    <button type="button" className="Shop__add" onClick={() => addToCart(p)}>
                      {inCart ? <FaCheck aria-hidden="true" /> : <FaShoppingCart aria-hidden="true" />}
                      {inCart ? 'Added' : 'Add to Cart'}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>

          {totalPages > 1 && (
            <nav className="Shop__pages" aria-label="Pagination">
              <button type="button" onClick={() => goToPage(page - 1)} disabled={page === 1} aria-label="Previous page">
                <FaChevronLeft aria-hidden="true" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button type="button" key={n} onClick={() => goToPage(n)} aria-current={page === n ? 'page' : undefined}>
                  {n}
                </button>
              ))}
              <button type="button" onClick={() => goToPage(page + 1)} disabled={page === totalPages} aria-label="Next page">
                <FaChevronRight aria-hidden="true" />
              </button>
            </nav>
          )}
        </section>
      </div>
    </main>
  )
}

export default ShopMain