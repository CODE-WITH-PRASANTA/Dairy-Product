import React from 'react'
import { FaShieldAlt, FaHeartbeat, FaHandshake, FaAward, FaBullseye, FaEye, FaLeaf } from 'react-icons/fa'
import './AboutMain.css'

const IMAGE_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyImage1.webp'

const VALUES = [
  { title: 'Purity', text: '100% pure and natural products', Icon: FaShieldAlt },
  { title: 'Health', text: 'Better nutrition for a healthier life', Icon: FaHeartbeat },
  { title: 'Trust', text: 'Building long-term relationships', Icon: FaHandshake },
  { title: 'Quality', text: 'Uncompromising quality standards', Icon: FaAward },
]

const GOALS = [
  {
    title: 'Our Mission',
    text: 'To provide pure and nutritious dairy products that promote health and happiness.',
    Icon: FaBullseye,
  },
  {
    title: 'Our Vision',
    text: 'To become a trusted dairy brand, nourishing every family in India.',
    Icon: FaEye,
  },
]

const AboutMain = () => {
  return (
    <main className="AboutMain">
      <div className="AboutMain__container">
        <div className="AboutMain__top">
          <figure className="AboutMain__media">
            <img src={IMAGE_URL} alt="TopLife Dairy" className="AboutMain__image" />
          </figure>

          <section className="AboutMain__story">
            <h1 className="AboutMain__title">Our Story</h1>
            <p className="AboutMain__text">
              TopLife Dairy Products was born from a simple belief: everyone deserves pure,
              nutritious and delicious dairy products. With a commitment to quality, health
              and trust, we bring you the best of nature’s goodness, straight from our farms
              to your home.
            </p>
            <p className="AboutMain__text">
              From traditional Desi Ghee to a wide range of dairy delights, TopLife stands
              for freshness, purity and care in every drop.
            </p>
            <p className="AboutMain__tagline">
              Goodness in Every Bite <FaLeaf className="AboutMain__leaf" aria-hidden="true" />
            </p>
          </section>

          <section className="AboutMain__values">
            <h2 className="AboutMain__title">Our Values</h2>
            <ul className="AboutMain__list">
              {VALUES.map(({ title, text, Icon }) => (
                <li key={title} className="AboutMain__value">
                  <span className="AboutMain__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="AboutMain__valueTitle">{title}</h3>
                  <p className="AboutMain__valueText">{text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="AboutMain__band">
          {GOALS.map(({ title, text, Icon }) => (
            <section key={title} className="AboutMain__goal">
              <Icon className="AboutMain__goalIcon" aria-hidden="true" />
              <div className="AboutMain__goalBody">
                <h2 className="AboutMain__goalTitle">{title}</h2>
                <p className="AboutMain__goalText">{text}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default AboutMain