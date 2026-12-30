import React from 'react'
import {
  FaBalanceScale, FaBoxOpen, FaCreditCard, FaFileAlt,
  FaLeaf, FaShieldAlt, FaShoppingCart, FaUsers,
} from 'react-icons/fa'
import './TermAndCondition.css'

const TERMS = [
  {
    title: 'Acceptance of Terms',
    Icon: FaFileAlt,
    text: 'By accessing and using the TopLife website, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.',
  },
  {
    title: 'Use of Our Products',
    Icon: FaShoppingCart,
    text: 'TopLife dairy products are intended for personal and household use only. Do not misuse, resell, or distribute our products without permission.',
  },
  {
    title: 'Account Responsibility',
    Icon: FaUsers,
    text: 'If you create an account, you are responsible for maintaining the confidentiality of your account details and for all activities under your account.',
  },
  {
    title: 'Payments & Orders',
    Icon: FaCreditCard,
    text: 'All payments must be made through our secure payment methods. We reserve the right to cancel or refuse any order at our discretion.',
  },
  {
    title: 'Returns & Refunds',
    Icon: FaBoxOpen,
    text: 'If you are not satisfied with our products, please refer to our Refund Policy for details on returns and refunds.',
  },
  {
    title: 'Privacy',
    Icon: FaShieldAlt,
    text: 'Your personal information is safe with us. We do not share your data with third parties except as required by law.',
  },
  {
    title: 'Changes to Terms',
    Icon: FaBalanceScale,
    text: 'TopLife reserves the right to update or modify these Terms & Conditions at any time. Changes will be effective immediately upon posting on this page. We encourage you to review this page periodically.',
  },
]

const TermAndCondition = () => {
  return (
    <section className="Terms">
      <header className="Terms__header">
        <h1 className="Terms__title">Terms &amp; Conditions</h1>
        <span className="Terms__divider" aria-hidden="true"><FaLeaf /></span>
        <p className="Terms__subtitle">Please read these terms carefully before using our services.</p>
      </header>

      <ol className="Terms__list">
        {TERMS.map(({ title, text, Icon }, index) => (
          <li key={title} className="Terms__card">
            <span className="Terms__icon" aria-hidden="true">
              <Icon />
            </span>
            <div>
              <h2 className="Terms__cardTitle">{index + 1}. {title}</h2>
              <p className="Terms__text">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default TermAndCondition