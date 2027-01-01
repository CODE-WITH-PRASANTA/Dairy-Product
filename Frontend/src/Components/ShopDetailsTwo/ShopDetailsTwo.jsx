import { useEffect, useRef, useState } from "react";
import "./ShopDetailsTwo.css";

const BASE = "https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev";
const img = (file) => `${BASE}/${file}.webp`;

// Set to true if DairyHero1 has no headline printed on it
const SHOW_BANNER_TEXT = false;

const PRODUCTS = [
  { id: "combo", name: "Desi Ghee Family Combo", size: "500 ml + 250 ml", price: 650, mrp: 820, image: img("DairyImage5") },
  { id: "classic", name: "Classic Desi Ghee", size: "250 ml • Glass Jar", price: 240, mrp: 299, image: img("DairyImage4") },
  { id: "traditional", name: "Traditional Desi Ghee", size: "500 ml • Glass Jar", price: 460, mrp: 560, image: img("DairyImage1") },
  { id: "litre", name: "Desi Ghee (1 Litre)", size: "1 Ltr • Premium Pack", price: 860, mrp: 999, image: img("DairyImage2") },
  { id: "organic", name: "Organic Desi Ghee", size: "500 ml • Organic", price: 499, mrp: 599, image: img("DairyImage5") },
];

const PER_PAGE = 4;

const POINTS = ["Pure & Natural Desi Ghee", "Rich in Nutrients", "Boosts Immunity", "Perfect for Cooking & Daily Use"];

const FAQS = [
  ["How should I store desi ghee?", "Keep the jar closed in a cool, dry place and always use a clean, dry spoon."],
  ["Why does ghee turn solid or grainy?", "Ghee naturally changes texture with temperature. Warm weather makes it soft and cool weather sets it."],
  ["Is shipping free?", "Shipping is free on orders above ₹999."],
];

const TABS = [
  ["description", "doc", "Description"],
  ["reviews", "star", "Reviews (2,500+)"],
  ["faqs", "help", "FAQs"],
];

const ICONS = {
  doc: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  star: "M12 3l2.8 5.8 6.2.9-4.500 4.400 1.100 6.200-5.600-3-5.600 3 1.100-6.200L3 9.700l6.200-.9z",
  help: "M12 22a10 10 0 100-20 10 10 0 000 20zM9.500 9a2.500 2.500 0 115 0c0 2-2.500 2-2.500 4M12 17h.01",
  check: "M5 12l5 5 9-10",
  heart: "M12 21C5 15.500 2 12.300 2 8.500 2 5.400 4.400 3 7.500 3c1.800 0 3.500.9 4.500 2.300C13 3.900 14.700 3 16.500 3 19.600 3 22 5.400 22 8.500c0 3.800-3 7-10 12.500z",
  cart: "M3 4h2l3 11h10l3-8H7M9 20h.01M17 20h.01",
  leaf: "M4 20c0-10 6-16 16-16 0 10-6 16-16 16zM4 20L14 10",
};

const Icon = ({ name, filled }) => (
  <svg className="ShopDetailsTwo-icon" viewBox="0 0 24 24" aria-hidden="true"
    fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d={ICONS[name]} />
  </svg>
);

const ShopDetailsTwo = ({ onAddToCart }) => {
  const [tab, setTab] = useState("description");
  const [liked, setLiked] = useState([]);
  const [cart, setCart] = useState({});
  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState("");
  const [reviews, setReviews] = useState([]);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");

  const [page, setPage] = useState(1);
  const headerRef = useRef(null);
  const totalPages = Math.ceil(PRODUCTS.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const visible = PRODUCTS.slice(start, start + PER_PAGE);

  const goToPage = (n) => {
    setPage(n);
    headerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isOpen = preview !== null;
  const move = (dir) => setPreview((i) => (i + dir + PRODUCTS.length) % PRODUCTS.length);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPreview(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const addToCart = (p) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    onAddToCart?.({ ...p, qty: 1 });
    setToast(`${p.name} added to cart`);
  };

  const toggleLike = (id) =>
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const submitReview = () => {
    if (!comment.trim()) return setToast("Write a few words before posting");
    setReviews((r) => [{ stars, comment: comment.trim() }, ...r]);
    setComment("");
    setToast("Review posted");
  };

  const current = isOpen ? PRODUCTS[preview] : null;

  return (
    <section className="ShopDetailsTwo">
      <div className="ShopDetailsTwo-container">
        <div className="ShopDetailsTwo-panel">
          <div className="ShopDetailsTwo-left">
            <div className="ShopDetailsTwo-tabs" role="tablist">
              {TABS.map(([key, icon, label]) => (
                <button key={key} type="button" role="tab" aria-selected={tab === key}
                  className={`ShopDetailsTwo-tab ${tab === key ? "ShopDetailsTwo--active" : ""}`}
                  onClick={() => setTab(key)}>
                  <Icon name={icon} /> {label}
                </button>
              ))}
            </div>

            <div className="ShopDetailsTwo-content" role="tabpanel">
              {tab === "description" && (
                <>
                  <h2 className="ShopDetailsTwo-subtitle">About This Product</h2>
                  <p className="ShopDetailsTwo-text">
                    Experience the purity and richness of Gaon Amrit Pure Desi Ghee. Made from fresh cow’s
                    milk, this desi ghee is 100% natural, chemical-free and packed with nutrition. It enhances
                    the taste of your food and supports better health for your family.
                  </p>
                  <ul className="ShopDetailsTwo-points">
                    {POINTS.map((point) => (
                      <li key={point}><span className="ShopDetailsTwo-check"><Icon name="check" /></span>{point}</li>
                    ))}
                  </ul>
                </>
              )}

              {tab === "reviews" && (
                <>
                  <h2 className="ShopDetailsTwo-subtitle">4.8 out of 5 from 2,500+ reviews</h2>
                  <div className="ShopDetailsTwo-starPicker">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={stars === n}
                        className={n <= stars ? "ShopDetailsTwo--filled" : ""} onClick={() => setStars(n)}>★</button>
                    ))}
                  </div>
                  <textarea className="ShopDetailsTwo-input" rows="2" value={comment} aria-label="Your review"
                    placeholder="How was the ghee?" onChange={(e) => setComment(e.target.value)} />
                  <button type="button" className="ShopDetailsTwo-cartBtn" onClick={submitReview}>Post review</button>
                  {reviews.map((r, i) => (
                    <p key={reviews.length - i} className="ShopDetailsTwo-review">
                      <b>{"★".repeat(r.stars)}</b> {r.comment}
                    </p>
                  ))}
                </>
              )}

              {tab === "faqs" && FAQS.map(([q, a]) => (
                <details key={q} className="ShopDetailsTwo-faq">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="ShopDetailsTwo-banner">
            <img src={img("DairyHero1")} alt="Gaon Amrit pure desi ghee" />
            {SHOW_BANNER_TEXT && (
              <p className="ShopDetailsTwo-bannerText">Pure Goodness<br />for a <strong>Healthy Life</strong></p>
            )}
          </div>
        </div>

        <div className="ShopDetailsTwo-header" ref={headerRef}>
          <h2 className="ShopDetailsTwo-heading"><Icon name="leaf" /> You May Also Like</h2>
          <a className="ShopDetailsTwo-viewAll" href="/shop">View All Products →</a>
        </div>

        <div className="ShopDetailsTwo-grid">
          {visible.map((p, i) => (
            <article key={p.id} className="ShopDetailsTwo-card">
              <div className="ShopDetailsTwo-media">
                <button type="button" className="ShopDetailsTwo-imageBtn" onClick={() => setPreview(start + i)}
                  aria-label={`View ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" />
                </button>
                <button type="button" aria-label={`Wishlist ${p.name}`} aria-pressed={liked.includes(p.id)}
                  className={`ShopDetailsTwo-wishlist ${liked.includes(p.id) ? "ShopDetailsTwo--liked" : ""}`}
                  onClick={() => toggleLike(p.id)}>
                  <Icon name="heart" filled={liked.includes(p.id)} />
                </button>
              </div>
              <div className="ShopDetailsTwo-info">
                <h3 className="ShopDetailsTwo-name">{p.name}</h3>
                <span className="ShopDetailsTwo-size">{p.size}</span>
                <div className="ShopDetailsTwo-priceRow">
                  <strong className="ShopDetailsTwo-price">₹{p.price}</strong>
                  <del className="ShopDetailsTwo-mrp">₹{p.mrp}</del>
                </div>
                <button type="button" className="ShopDetailsTwo-cartBtn" onClick={() => addToCart(p)}>
                  <Icon name="cart" /> {cart[p.id] ? `Added (${cart[p.id]})` : "Add to Cart"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="ShopDetailsTwo-pagination" aria-label="Product pages">
            <button type="button" className="ShopDetailsTwo-pageBtn" disabled={page === 1}
              onClick={() => goToPage(page - 1)} aria-label="Previous page">‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" aria-label={`Page ${n}`}
                aria-current={page === n ? "page" : undefined}
                className={`ShopDetailsTwo-pageBtn ${page === n ? "ShopDetailsTwo--active" : ""}`}
                onClick={() => goToPage(n)}>{n}</button>
            ))}
            <button type="button" className="ShopDetailsTwo-pageBtn" disabled={page === totalPages}
              onClick={() => goToPage(page + 1)} aria-label="Next page">›</button>
          </nav>
        )}
      </div>

      {current && (
        <div className="ShopDetailsTwo-lightbox" role="dialog" aria-modal="true" aria-label={current.name}
          onClick={() => setPreview(null)}>
          <div className="ShopDetailsTwo-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="ShopDetailsTwo-close" aria-label="Close" autoFocus
              onClick={() => setPreview(null)}>×</button>
            <img src={current.image} alt={current.name} />
            <h3>{current.name}</h3>
            <p>{current.size} • ₹{current.price}</p>
            <div className="ShopDetailsTwo-modalActions">
              <button type="button" className="ShopDetailsTwo-arrow" aria-label="Previous product" onClick={() => move(-1)}>‹</button>
              <button type="button" className="ShopDetailsTwo-cartBtn" onClick={() => addToCart(current)}>Add to Cart</button>
              <button type="button" className="ShopDetailsTwo-arrow" aria-label="Next product" onClick={() => move(1)}>›</button>
            </div>
          </div>
        </div>
      )}

      <div className={`ShopDetailsTwo-toast ${toast ? "ShopDetailsTwo--visible" : ""}`} role="status">{toast}</div>
    </section>
  );
};

export default ShopDetailsTwo;