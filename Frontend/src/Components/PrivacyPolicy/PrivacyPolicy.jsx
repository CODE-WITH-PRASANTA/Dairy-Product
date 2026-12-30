import React from 'react'
import {
  FaCogs, FaCookieBite, FaEnvelope, FaLeaf, FaLock,
  FaShieldAlt, FaSyncAlt, FaUsers,
} from 'react-icons/fa'
import './PrivacyPolicy.css'

const EMAIL = 'info@toplife.in'
const PHONE = '+91 77356 82314'

const POLICIES = [
  {
    title: 'Information We Collect',
    Icon: FaLock,
    text: 'We collect personal information such as your name, email address, phone number, delivery address and payment details when you place an order, subscribe to our newsletter or interact with our website.',
  },
  {
    title: 'How We Use Your Information',
    Icon: FaCogs,
    text: 'Your information is used to process orders, provide customer support, improve our products and services, and send you updates about offers, products and events.',
  },
  {
    title: 'Sharing Your Information',
    Icon: FaUsers,
    text: 'We do not sell, trade or rent your personal information to third parties. We may share your information with trusted partners only when necessary to deliver our services (e.g. payment processors, courier partners).',
  },
  {
    title: 'Cookies & Tracking Technologies',
    Icon: FaCookieBite,
    text: 'Our website uses cookies and similar technologies to enhance your browsing experience, analyze usage and deliver personalized content. You can manage cookies through your browser settings.',
  },
  {
    title: 'Data Security',
    Icon: FaShieldAlt,
    text: 'We implement appropriate security measures to protect your personal data from unauthorized access, alteration, disclosure or destruction.',
  },
  {
    title: 'Your Rights',
    Icon: FaSyncAlt,
    text: 'You have the right to access, correct, update or delete your personal information. You can also opt-out of receiving promotional emails from us at any time.',
  },
  {
    title: 'Contact Us',
    Icon: FaEnvelope,
    text: (
      <>
        If you have any questions or concerns about our Privacy Policy, please contact us at:{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call us at{' '}
        <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a>.
      </>
    ),
  },
]

const PrivacyPolicy = () => {
  return (
    <section className="Privacy">
      <header className="Privacy__header">
        <h1 className="Privacy__title">Privacy Policy</h1>
        <span className="Privacy__divider" aria-hidden="true"><FaLeaf /></span>
        <p className="Privacy__subtitle">Your privacy matters to us. Here is how we collect, use and protect your information.</p>
      </header>

      <ol className="Privacy__list">
        {POLICIES.map(({ title, text, Icon }, index) => (
          <li key={title} className="Privacy__card">
            <span className="Privacy__icon" aria-hidden="true">
              <Icon />
            </span>
            <div>
              <h2 className="Privacy__cardTitle">{index + 1}. {title}</h2>
              <p className="Privacy__text">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default PrivacyPolicy