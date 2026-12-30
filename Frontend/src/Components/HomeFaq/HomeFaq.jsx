import React, { useState } from 'react'
import './HomeFaq.css'

// Replace with your real contact details
const WHATSAPP_NUMBER = '910000000000' // country code + number, no + or spaces
const EMAIL = 'care@example.com'
const HOURS = 'Customer care is available daily from 6:00 AM to 9:00 PM.'
const ADDRESS = 'Your shop address, City, State, PIN code.'

// Check every answer and change it to match your business
const FAQS = [
  {
    question: 'What products does TopLife offer?',
    answer: 'TopLife offers dairy favourites such as milk, curd, paneer, butter, ghee and sweets. See the app for what is available now.',
  },
  {
    question: 'How can I place an order?',
    answer: 'Open the TopLife app, choose your products and confirm your order.',
  },
  {
    question: 'How should I store dairy products?',
    answer: 'Follow the instructions on the pack. Keep fresh items like milk, curd and paneer refrigerated.',
  },
  {
    question: 'What if there is a problem with my order?',
    answer: 'Message our customer care on WhatsApp or email us with your order details, and we will help you.',
  },
]

const HomeFaq = () => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="HomeFaq">
      <div className="HomeFaq__faqArea">
        <div className="HomeFaq__container HomeFaq__layout">
          <header className="HomeFaq__header">
            <p className="HomeFaq__tagline">Good questions</p>
            <h2 className="HomeFaq__title">Frequently asked.</h2>
            <p className="HomeFaq__intro">
              Quick answers about TopLife products, ordering and support.
            </p>
          </header>

          <ul className="HomeFaq__list">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index

              return (
                <li
                  key={question}
                  className={isOpen ? 'HomeFaq__item HomeFaq__item--open' : 'HomeFaq__item'}
                >
                  <h3 className="HomeFaq__heading">
                    <button
                      type="button"
                      id={`HomeFaq-question-${index}`}
                      className="HomeFaq__question"
                      aria-expanded={isOpen}
                      aria-controls={`HomeFaq-answer-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      {question}
                      <span className="HomeFaq__icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={`HomeFaq-answer-${index}`}
                    className="HomeFaq__panel"
                    role="region"
                    aria-labelledby={`HomeFaq-question-${index}`}
                  >
                    <div className="HomeFaq__panelInner">
                      <p className="HomeFaq__answer">{answer}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="HomeFaq__contactArea">
        <div className="HomeFaq__container">
          <div className="HomeFaq__card">
            <div>
              <p className="HomeFaq__tagline">Get in touch</p>
              <h2 className="HomeFaq__title">We’d love to hear from you.</h2>
              <p className="HomeFaq__info">{HOURS}</p>
              <address className="HomeFaq__info">{ADDRESS}</address>
            </div>

            <div className="HomeFaq__actions">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="HomeFaq__button HomeFaq__button--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp customer care <span aria-hidden="true">↗</span>
              </a>
              <a href={`mailto:${EMAIL}`} className="HomeFaq__button">
                Email TopLife
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeFaq