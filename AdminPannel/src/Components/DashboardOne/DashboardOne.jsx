import React, { useEffect, useState } from 'react'
import './DashboardOne.css'

// Counts from 0 to the target once, then stops
const useCountUp = (target, duration = 1800) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let frame
    let start
    const tick = (time) => {
      if (start === undefined) start = time
      const progress = Math.min((time - start) / duration, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

const icons = {
  products: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 3.5 6.5 12 11l8.500-4.500L12 2ZM3 8.300v9.200L11 22v-9.500L3 8.300Zm18 0-8 4.200V22l8-4.500V8.300Z" />
    </svg>
  ),
  blogs: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.500V9h5.500L13 3.500ZM8 12v1.800h8V12H8Zm0 4v1.800h8V16H8Z" />
    </svg>
  ),
  enquiries: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="9" cy="8" r="3.800" />
      <circle cx="17" cy="9" r="2.800" />
      <path d="M2 19c0-3.500 3.500-5.500 7-5.500s7 2 7 5.500v1H2v-1Zm15.500 1v-1c0-2-.8-3.600-2.100-4.800 3-.5 6.600 1.100 6.600 4.300V20h-4.500Z" />
    </svg>
  ),
  orders: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 3h3.300l.7 3h16l-2.500 9H8L5 5H2V3Z" />
      <circle cx="9" cy="19.500" r="2" />
      <circle cx="18" cy="19.500" r="2" />
    </svg>
  ),
}

// Faded background artwork on the right side of each card
const art = {
  products: (
    <svg viewBox="0 0 100 120">
      <rect x="36" y="6" width="28" height="12" rx="3" fill="#b9c4b4" />
      <path d="M38 18h24v18c0 8 16 14 16 30v42q0 10-10 10H32q-10 0-10-10V66c0-16 16-22 16-30Z" fill="#fff" stroke="#b9c4b4" strokeWidth="2" />
      <path d="M25 62q25 8 50 0v45q0 8-8 8H33q-8 0-8-8Z" fill="#e9eadf" />
    </svg>
  ),
  blogs: (
    <svg viewBox="0 0 120 100" fill="#fbf3e0" stroke="#c99a3c" strokeWidth="2.500" strokeLinecap="round">
      <path d="M60 22Q38 8 8 16v66q30-8 52 6 22-14 52-6V16Q82 8 60 22Zv66" />
      <path d="M18 32q16-3 32 4M18 46q16-3 32 4M18 60q16-3 32 4M70 36q16-7 32-4M70 50q16-7 32-4M70 64q16-7 32-4" fill="none" />
    </svg>
  ),
  enquiries: (
    <svg viewBox="0 0 120 120" fill="#6f95a3">
      <circle cx="60" cy="48" r="23" />
      <path d="M18 120c0-28 18-42 42-42s42 14 42 42Z" />
      <path d="M31 50V42a29 29 0 0 1 58 0v8M89 55q0 20-27 20" fill="none" stroke="#3f6878" strokeWidth="5" />
      <rect x="25" y="40" width="11" height="22" rx="5" fill="#3f6878" />
      <rect x="84" y="40" width="11" height="22" rx="5" fill="#3f6878" />
    </svg>
  ),
  orders: (
    <svg viewBox="0 0 100 120">
      <path d="M18 36h64l8 76H10Z" fill="#e5938a" />
      <path d="M34 50V28a16 18 0 0 1 32 0v22" fill="none" stroke="#c9635c" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
}

const stats = [
  { id: 'products', title: 'Total Products', count: 124, growth: 12 },
  { id: 'blogs', title: 'Total Blogs', count: 48, growth: 8 },
  { id: 'enquiries', title: 'Total Enquiries', count: 892, growth: 18 },
  { id: 'orders', title: 'Total Orders', count: 356, growth: 14 },
]

const DashboardOneCard = ({ id, title, count, growth }) => {
  const animatedCount = useCountUp(count)
  const animatedGrowth = useCountUp(growth)

  return (
    <article className={`DashboardOne__card DashboardOne__card--${id}`}>
      <div className="DashboardOne__icon" aria-hidden="true">{icons[id]}</div>
      <div className="DashboardOne__content">
        <h3 className="DashboardOne__title">{title}</h3>
        <p className="DashboardOne__count" aria-label={String(count)}>{animatedCount}</p>
        <p className="DashboardOne__growth">
          <span className="DashboardOne__percent">↑ +{animatedGrowth}%</span> from last month
        </p>
      </div>
      <div className="DashboardOne__art" aria-hidden="true">{art[id]}</div>
    </article>
  )
}

const DashboardOne = () => {
  return (
    <section className="DashboardOne">
      <div className="DashboardOne__grid">
        {stats.map((stat) => (
          <DashboardOneCard key={stat.id} {...stat} />
        ))}
      </div>
    </section>
  )
}

export default DashboardOne