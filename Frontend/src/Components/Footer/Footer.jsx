import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaPhoneAlt, FaEnvelope,
  FaMapMarkerAlt, FaClock, FaPaperPlane, FaChevronRight, FaChevronUp,
  FaLeaf, FaShieldAlt, FaTruck, FaHeart,
} from 'react-icons/fa'
import './Footer.css'

const LOGO_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyLogo.webp'

// Replace these with your real details
const PHONE_DISPLAY = '+91 00000 00000'
const PHONE_LINK = '+910000000000'
const WHATSAPP_NUMBER = '910000000000'
const EMAIL = 'info@example.com'
const ADDRESS = 'Your shop address here'
const HOURS = 'Mon - Sun: add your timings'
const SUBSCRIBE_URL = '' // your newsletter API address

const SOCIALS = [
  { name: 'Facebook', url: 'https://www.facebook.com/', Icon: FaFacebookF },
  { name: 'Instagram', url: 'https://www.instagram.com/', Icon: FaInstagram },
  { name: 'YouTube', url: 'https://www.youtube.com/', Icon: FaYoutube },
  { name: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: FaWhatsapp },
]

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      ['Home', '/'], ['Shop', '/shop'], ['Categories', '/categories'],
      ['About', '/about'], ['Our story', '/our-story'],
    ],
  },
  {
    title: 'Quick links',
    links: [
      ['Our mission', '/our-mission'], ['FAQs', '/faqs'],
      ['Careers', '/careers'], ['Partners', '/partners'],
      ['Shop in the app', '/app'],
    ],
  },
]

const CONTACTS = [
  { label: 'Visit us', value: ADDRESS, Icon: FaMapMarkerAlt },
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: FaEnvelope },
  { label: 'Call us', value: PHONE_DISPLAY, href: `tel:${PHONE_LINK}`, Icon: FaPhoneAlt },
  { label: 'Opening hours', value: HOURS, Icon: FaClock },
]

const FEATURES = [
  { title: 'Fresh daily', text: 'Dairy packed for everyday freshness.', Icon: FaLeaf },
  { title: 'Quality checked', text: 'Care taken at every step.', Icon: FaShieldAlt },
  { title: 'Easy delivery', text: 'Your favourites, brought home.', Icon: FaTruck },
  { title: 'Family friendly', text: 'Goodness for every table.', Icon: FaHeart },
]

const scrollToTop = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

const Footer = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!SUBSCRIBE_URL) {
      setStatus('Email sign-up is not available yet.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      const res = await fetch(SUBSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('Thank you for subscribing!')
      setEmail('')
    } catch {
      setStatus('Could not subscribe. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <footer className="Footer">
      <div className="Footer__wave" aria-hidden="true" />

      <div className="Footer__container">
        <section className="Footer__newsletter" aria-labelledby="footer-newsletter">
          <div className="Footer__newsletterText">
            <h2 id="footer-newsletter">Fresh news, straight to your inbox</h2>
            <p>Get updates on new products and offers.</p>
          </div>
          <div className="Footer__newsletterForm">
            <form className="Footer__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="Footer__input"
                placeholder="Enter your email"
                aria-label="Email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="Footer__button" disabled={sending}>
                {sending ? 'Sending…' : 'Subscribe'}
                <FaPaperPlane aria-hidden="true" />
              </button>
            </form>
            <p className="Footer__status" role="status">{status}</p>
          </div>
        </section>

        <div className="Footer__grid">
          <div className="Footer__about">
            <Link to="/" className="Footer__logo" aria-label="TopLife home">
              <img src={LOGO_URL} alt="TopLife" loading="lazy" width="1277" height="1231" />
            </Link>
            <p>
              TopLife Dairy Products brings the goodness of milk to your home,
              from everyday milk and curd to paneer, butter and ghee.
            </p>
            <ul className="Footer__socials">
              {SOCIALS.map(({ name, url, Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    className={`Footer__social Footer__social--${name.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map(({ title, links }) => (
            <nav key={title} className="Footer__nav" aria-label={title}>
              <h3 className="Footer__title">{title}</h3>
              <ul className="Footer__links">
                {links.map(([label, path]) => (
                  <li key={path}>
                    <Link to={path}>
                      <FaChevronRight aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="Footer__contactBlock">
            <h3 className="Footer__title">Get in touch</h3>
            <ul className="Footer__contact">
              {CONTACTS.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <span className="Footer__contactIcon"><Icon aria-hidden="true" /></span>
                  <div>
                    <span className="Footer__contactLabel">{label}</span>
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="Footer__features">
          {FEATURES.map(({ title, text, Icon }) => (
            <li key={title} className="Footer__feature">
              <span className="Footer__featureIcon"><Icon aria-hidden="true" /></span>
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="Footer__bottom">
        <div className="Footer__container Footer__bottomRow">
          <p>© {new Date().getFullYear()} TopLife. All rights reserved.</p>
          <div className="Footer__legal">
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
          <p>
            Developed and designed by{' '}
            <a
              href="https://prwebstock.com/"
              className="Footer__credit"
              target="_blank"
              rel="noopener noreferrer"
            >
              PR WEBSTOCK
            </a>
          </p>
       
        </div>
      </div>
    </footer>
  )
}

export default Footer