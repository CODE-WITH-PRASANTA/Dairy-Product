import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaWineBottle, FaShieldAlt, FaTruck, FaCreditCard, FaBoxOpen, FaHeadset,
  FaChevronDown, FaChevronRight, FaEnvelope, FaAward, FaLeaf, FaHeart,
} from 'react-icons/fa'
import './FaqMain.css'

const IMAGE_URL =
  'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyImage2.webp'

// Check every answer and change it to match your real policies
const FAQS = [
  {
    question: 'What makes TopLife products special?',
    answer: 'TopLife brings everyday dairy to your home, including milk, curd, paneer, butter and ghee, with a focus on freshness and quality.',
    Icon: FaWineBottle,
  },
  {
    question: 'Are TopLife dairy products safe and hygienic?',
    answer: 'We take care over hygiene and quality. Please check the date and storage instructions on each pack, and keep fresh dairy refrigerated.',
    Icon: FaShieldAlt,
  },
  {
    question: 'Do you deliver products to my area?',
    answer: 'Delivery depends on your location. Contact us with your area and PIN code and we will confirm whether we can deliver to you.',
    Icon: FaTruck,
  },
  {
    question: 'What are the payment options?',
    answer: 'Please contact our team to know the payment options currently available for your order.',
    Icon: FaCreditCard,
  },
  {
    question: 'What is your return policy?',
    answer: 'If there is a problem with your order, contact us as soon as possible with your order details and a photo of the product.',
    Icon: FaBoxOpen,
  },
  {
    question: 'How can I contact customer support?',
    answer: 'Open our Contact page to call, email or send us a message.',
    Icon: FaHeadset,
  },
]

const HIGHLIGHTS = [
  { lines: ['100% Pure', '& Nutritious'], Icon: FaAward },
  { lines: ['Trusted by', 'Millions'], Icon: FaLeaf },
  { lines: ['Goodness in', 'Every Drop'], Icon: FaHeart },
]

const FaqMain = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <main className="Faq">
      <header className="Faq__hero">
        <span className="Faq__eyebrow">FAQs</span>
        <h1>Frequently Asked <em>Questions</em></h1>
        <p>
          Find quick answers about TopLife products, delivery, payments and
          support. If you need more help, our team is just a message away.
        </p>
      </header>

      <div className="Faq__container Faq__layout">
        <aside className="Faq__help">
          <h2>Still Have Questions?</h2>
          <p>Our team is always here to help you.</p>
          <div className="Faq__imageBox">
            <img src={IMAGE_URL} alt="TopLife dairy" />
          </div>
          <Link to="/contact" className="Faq__button">
            <FaEnvelope aria-hidden="true" />
            Contact Us
            <FaChevronRight aria-hidden="true" />
          </Link>
          <span className="Faq__tagline">We’re here to help!</span>
        </aside>

        <ul className="Faq__list">
          {FAQS.map(({ question, answer, Icon }, index) => {
            const isOpen = openIndex === index
            return (
              <li key={question} className={`Faq__item${isOpen ? ' Faq__item--open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="Faq__icon"><Icon aria-hidden="true" /></span>
                    <span className="Faq__question">{question}</span>
                    <FaChevronDown className="Faq__arrow" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-answer-${index}`}
                  className="Faq__answer"
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                >
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <ul className="Faq__highlights">
        {HIGHLIGHTS.map(({ lines, Icon }) => (
          <li key={lines[0]}>
            <Icon aria-hidden="true" />
            <span>{lines[0]}<br />{lines[1]}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default FaqMain