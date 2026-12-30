import React, { useState } from 'react'
import {
  FaHeadset, FaCommentDots, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock,
  FaUser, FaTag, FaPaperPlane, FaDirections, FaFacebookF, FaInstagram,
  FaYoutube, FaWhatsapp,
} from 'react-icons/fa'
import './Contact.css'

// Replace these with your real details
const PHONE_DISPLAY = '+91 00000 00000'
const PHONE_LINK = '+910000000000'
const WHATSAPP_NUMBER = '910000000000'
const EMAIL = 'info@example.com'
const ADDRESS = 'Vani Vihar, Bhubaneswar, Odisha 751004'
const HOURS = 'Mon - Sun: add your timings'
const CONTACT_URL = '' // your form API address (empty = opens the visitor's email app)

// For an exact pin, put your shop name or "latitude,longitude" here
const MAP_QUERY = 'Vani Vihar, Bhubaneswar, Odisha 751004'
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`

const DETAILS = [
  { title: 'Our Address', value: ADDRESS, Icon: FaMapMarkerAlt },
  { title: 'Phone Number', value: PHONE_DISPLAY, href: `tel:${PHONE_LINK}`, Icon: FaPhoneAlt },
  { title: 'Email Us', value: EMAIL, href: `mailto:${EMAIL}`, Icon: FaEnvelope },
  { title: 'Our Timings', value: HOURS, Icon: FaClock },
]

const SOCIALS = [
  { name: 'Facebook', url: 'https://www.facebook.com/', Icon: FaFacebookF },
  { name: 'Instagram', url: 'https://www.instagram.com/', Icon: FaInstagram },
  { name: 'YouTube', url: 'https://www.youtube.com/', Icon: FaYoutube },
  { name: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: FaWhatsapp },
]

const FIELDS = [
  { name: 'name', label: 'Your Name', type: 'text', autoComplete: 'name', Icon: FaUser },
  { name: 'email', label: 'Your Email', type: 'email', autoComplete: 'email', Icon: FaEnvelope },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', Icon: FaTag, full: true },
]

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('')

    if (!CONTACT_URL) {
      const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
      setStatus('Opening your email app to send the message.')
      return
    }

    setSending(true)
    try {
      const res = await fetch(CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setForm(EMPTY_FORM)
      setStatus('Thank you! We will get back to you soon.')
    } catch {
      setStatus('Could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="Contact">
      <header className="Contact__hero">
        <span className="Contact__eyebrow">Contact Us</span>
        <h1>Get in <em>Touch</em></h1>
        <p>
          Have a question about our milk, curd, paneer or ghee? We would love to
          hear from you. Call, write or visit us at Vani Vihar, Bhubaneswar.
        </p>
      </header>

      <div className="Contact__container Contact__grid">
        <section className="Contact__card" aria-labelledby="contact-info">
          <div className="Contact__cardHead">
            <span className="Contact__headIcon"><FaHeadset aria-hidden="true" /></span>
            <div>
              <h2 id="contact-info">Our Contact Information</h2>
              <p>Reach out to us through any of these channels.</p>
            </div>
          </div>

          <div className="Contact__cardBody">
            <ul className="Contact__details">
              {DETAILS.map(({ title, value, href, Icon }) => (
                <li key={title}>
                  <span className="Contact__icon"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                  </div>
                </li>
              ))}
            </ul>

            <ul className="Contact__socials">
              {SOCIALS.map(({ name, url, Icon }) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="Contact__card" aria-labelledby="contact-form">
          <div className="Contact__cardHead">
            <span className="Contact__headIcon"><FaCommentDots aria-hidden="true" /></span>
            <div>
              <h2 id="contact-form">Send Us a Message</h2>
              <p>Have a question? Write to us and we’ll get back to you soon.</p>
            </div>
          </div>

          <form className="Contact__cardBody Contact__form" onSubmit={handleSubmit}>
            {FIELDS.map(({ name, label, type, autoComplete, Icon, full }) => (
              <label key={name} className={`Contact__field${full ? ' Contact__field--full' : ''}`}>
                <Icon aria-hidden="true" />
                <input
                  name={name}
                  type={type}
                  autoComplete={autoComplete}
                  placeholder={`${label} *`}
                  aria-label={label}
                  value={form[name]}
                  onChange={handleChange}
                  required
                />
              </label>
            ))}

            <label className="Contact__field Contact__field--full Contact__field--area">
              <FaCommentDots aria-hidden="true" />
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message *"
                aria-label="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <div className="Contact__actions">
              <button type="submit" className="Contact__button" disabled={sending}>
                <FaPaperPlane aria-hidden="true" />
                {sending ? 'Sending…' : 'Send Message'}
              </button>
              <span className="Contact__tagline">Stay Healthy.. Stay Happy..</span>
            </div>
            <p className="Contact__status" role="status">{status}</p>
          </form>
        </section>
      </div>

      <section className="Contact__location" aria-labelledby="contact-location">
        <iframe
          className="Contact__map"
          src={MAP_SRC}
          title="Map of Vani Vihar, Bhubaneswar"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="Contact__locationCard">
          <span className="Contact__pin"><FaMapMarkerAlt aria-hidden="true" /></span>
          <h2 id="contact-location">Our Location</h2>
          <p>{ADDRESS}</p>
          <p className="Contact__near">Near Utkal University, Vani Vihar</p>
          <a className="Contact__button" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            <FaDirections aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </section>
    </main>
  )
}

export default Contact