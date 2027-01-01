import { useEffect, useRef, useState } from "react";
import "./ShopDetailsMain.css";

const BASE = "https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev";
const IMAGES = [5, 4, 1, 2].map((n) => `${BASE}/DairyImage${n}.webp`);

const PRODUCT = { id: "desi-ghee", name: "Pure Desi Ghee", price: 450, mrp: 550, rating: 4.8, reviews: "2,500+" };
const MAX_QTY = 10;

const ICONS = {
  home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  heart: "M12 21C5 15.5 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.8 0 3.5.9 4.5 2.3C13 3.9 14.7 3 16.500 3 19.600 3 22 5.4 22 8.500c0 3.800-3 7-10 12.500z",
  leaf: "M20 4C10 4 4 8 4 15c0 1.5.4 2.8 1 3.8L3 21l1.4 1 2-2.3C14 23 21 17 20 4zM7 17c2-5 6-7 9-8-4 3-6 5-9 8z",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M8 15h8",
  truck: "M2 6h12v11H2zM14 10h4l4 4v3h-8M6 20a2 2 0 100-4 2 2 0 000 4zM18 20a2 2 0 100-4 2 2 0 000 4z",
  cart: "M3 4h2l3 11h10l3-8H7M9 20h.01M17 20h.01",
  bolt: "M13 2L4 14h7l-1 8 10-13h-7z",
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.500-2-8-6-8-11V5zM8 12l3 3 5-6",
  box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  headset: "M4 14v-2a8 8 0 0116 0v2M4 14h4v6H4zM16 14h4v6h-4z",
  gift: "M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C8 9 6 3 12 9c6-6 4 0 0 0",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  close: "M6 6l12 12M18 6L6 18",
};

const Icon = ({ name, filled }) => (
  <svg className="ShopDetailsMain-icon" viewBox="0 0 24 24" aria-hidden="true"
    fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d={ICONS[name]} />
  </svg>
);

const FEATURES = [
  ["leaf", "100% Pure & Natural"],
  ["flask", "No Chemicals"],
  ["heart", "Good for Health"],
  ["truck", "Free Shipping on Orders Above ₹999"],
];

const SERVICES = [
  ["shield", "Secure Payments", "100% Secure"],
  ["box", "Fast Delivery", "Across India"],
  ["headset", "24/7 Support", "Get Help Anytime"],
  ["gift", "Easy Returns", "Hassle Free"],
];

const ShopDetailsMain = ({ onAddToCart, onBuyNow }) => {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [toast, setToast] = useState("");
  const touchX = useRef(null);

  const offLabel = `${Math.round((1 - PRODUCT.price / PRODUCT.mrp) * 100)}% OFF`;

  const step = (dir) => setActive((i) => (i + dir + IMAGES.length) % IMAGES.length);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  const swipe = {
    onTouchStart: (e) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) step(dx > 0 ? -1 : 1);
    },
  };

  const handleCart = () => {
    onAddToCart?.({ ...PRODUCT, qty, image: IMAGES[0] });
    setToast(`${qty} × ${PRODUCT.name} added to cart`);
  };

  const handleBuy = () => {
    if (onBuyNow) onBuyNow({ ...PRODUCT, qty });
    else setToast(`Order total ₹${PRODUCT.price * qty}. Connect checkout with onBuyNow.`);
  };

  return (
    <section className="ShopDetailsMain">
      <div className="ShopDetailsMain-container">
        <div className="ShopDetailsMain-topbar">
          <nav className="ShopDetailsMain-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="ShopDetailsMain-crumb"><Icon name="home" filled /> Home</a>
            <span>›</span>
            <a href="/shop" className="ShopDetailsMain-crumb">Shop</a>
            <span>›</span>
            <strong className="ShopDetailsMain-current">{PRODUCT.name}</strong>
          </nav>
        </div>

        <div className="ShopDetailsMain-layout">
          <div className="ShopDetailsMain-gallery">
            <div className="ShopDetailsMain-stage" {...swipe}>
              <button type="button" className="ShopDetailsMain-zoomBtn" onClick={() => setZoom(true)}>
                <img className="ShopDetailsMain-mainImage" src={IMAGES[active]}
                  alt={`${PRODUCT.name}, view ${active + 1}`} />
              </button>
              <span className="ShopDetailsMain-badge ShopDetailsMain-imageBadge">{offLabel}</span>
              <button type="button" aria-label="Wishlist" aria-pressed={liked}
                className={`ShopDetailsMain-wishlist ${liked ? "ShopDetailsMain--liked" : ""}`}
                onClick={() => { setLiked(!liked); setToast(liked ? "Removed from wishlist" : "Added to wishlist"); }}>
                <Icon name="heart" filled={liked} />
              </button>
            </div>

            <div className="ShopDetailsMain-thumbRow">
              <button type="button" className="ShopDetailsMain-arrow" onClick={() => step(-1)} aria-label="Previous image">
                <Icon name="left" />
              </button>
              <div className="ShopDetailsMain-thumbs">
                {IMAGES.map((src, i) => (
                  <button key={src} type="button" aria-label={`Show image ${i + 1}`}
                    className={`ShopDetailsMain-thumb ${i === active ? "ShopDetailsMain--active" : ""}`}
                    onClick={() => setActive(i)}>
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
              <button type="button" className="ShopDetailsMain-arrow" onClick={() => step(1)} aria-label="Next image">
                <Icon name="right" />
              </button>
            </div>
          </div>

          <div className="ShopDetailsMain-info">
            <h1 className="ShopDetailsMain-title">{PRODUCT.name}</h1>
            <div className="ShopDetailsMain-rating">
              <span className="ShopDetailsMain-stars" aria-label={`${PRODUCT.rating} out of 5`}>★★★★★</span>
              <span>{PRODUCT.rating} ({PRODUCT.reviews} Reviews)</span>
            </div>
            <p className="ShopDetailsMain-tagline">100% Pure, Natural &amp; Chemical-Free Desi Ghee</p>
            <div className="ShopDetailsMain-priceRow">
              <span className="ShopDetailsMain-price">₹{PRODUCT.price}</span>
              <del className="ShopDetailsMain-mrp">₹{PRODUCT.mrp}</del>
              <span className="ShopDetailsMain-badge">{offLabel}</span>
            </div>

            <ul className="ShopDetailsMain-features">
              {FEATURES.map(([icon, text]) => (
                <li key={text} className="ShopDetailsMain-feature">
                  <span className="ShopDetailsMain-featureIcon"><Icon name={icon} /></span>
                  {text}
                </li>
              ))}
            </ul>

            <div className="ShopDetailsMain-actions">
              <div className="ShopDetailsMain-qty">
                <button type="button" onClick={() => setQty(qty - 1)} disabled={qty === 1} aria-label="Decrease quantity">−</button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty(qty + 1)} disabled={qty === MAX_QTY} aria-label="Increase quantity">+</button>
              </div>
              <button type="button" className="ShopDetailsMain-cartBtn" onClick={handleCart}>
                <Icon name="cart" /> Add to Cart
              </button>
              <button type="button" className="ShopDetailsMain-buyBtn" onClick={handleBuy}>
                <Icon name="bolt" filled /> Buy Now
              </button>
            </div>

            <div className="ShopDetailsMain-services">
              {SERVICES.map(([icon, title, sub]) => (
                <div key={title} className="ShopDetailsMain-service">
                  <Icon name={icon} />
                  <div><strong>{title}</strong><small>{sub}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {zoom && (
        <div className="ShopDetailsMain-lightbox" role="dialog" aria-modal="true" aria-label="Product image"
          onClick={() => setZoom(false)} {...swipe}>
          <button type="button" className="ShopDetailsMain-close" aria-label="Close" autoFocus><Icon name="close" /></button>
          <button type="button" className="ShopDetailsMain-arrow" aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); step(-1); }}><Icon name="left" /></button>
          <img src={IMAGES[active]} alt={PRODUCT.name} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="ShopDetailsMain-arrow" aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); step(1); }}><Icon name="right" /></button>
        </div>
      )}

      <div className={`ShopDetailsMain-toast ${toast ? "ShopDetailsMain--visible" : ""}`} role="status">{toast}</div>
    </section>
  );
};

export default ShopDetailsMain;