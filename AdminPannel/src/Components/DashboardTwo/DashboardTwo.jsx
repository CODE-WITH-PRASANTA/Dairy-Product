import React, { useEffect, useRef, useState } from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import './DashboardTwo.css'

const BANNER_IMAGE = 'https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyHero1.webp'

const toData = (values, xs = values.map((_, i) => i)) =>
  values.map((sales, i) => ({ x: xs[i], sales }))

const monthLabel = (months) => (x) => months[x]

// Sample data: replace with your API values
const RANGES = [
  {
    key: '7d',
    label: '7 Days',
    data: toData([210, 245, 230, 290, 270, 340, 385]),
    ticks: [0, 1, 2, 3, 4, 5, 6],
    format: (x) => `Jan ${x + 24}`,
  },
  {
    key: '30d',
    label: '30 Days',
    data: toData(
      [100, 152, 140, 230, 160, 222, 212, 188, 282, 248, 385],
      [1, 4.7, 7.5, 11.5, 15, 18, 19, 20.7, 24.3, 27, 31],
    ),
    ticks: [1, 8, 15, 22, 30],
    format: (x) => `Jan ${Math.round(x)}`,
  },
  {
    key: '3m',
    label: '3 Months',
    data: toData([120, 160, 145, 210, 190, 260, 240, 300, 275, 330, 310, 380]),
    ticks: [0, 4, 8],
    format: (x) => `${['Nov', 'Dec', 'Jan'][Math.floor(x / 4)]} W${(x % 4) + 1}`,
  },
  {
    key: '1y',
    label: '1 Year',
    data: toData([90, 130, 120, 175, 160, 215, 200, 260, 245, 300, 340, 385]),
    ticks: [0, 2, 4, 6, 8, 10],
    format: monthLabel(['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']),
  },
]

const FEATURES = ['Fresh & Pure Products', 'Trusted by Thousands', 'Good for Your Health']

const RangeDropdown = ({ active, onSelect }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = RANGES.find((r) => r.key === active)

  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current.contains(e.target))) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  return (
    <div className="DashboardTwo__dropdown" ref={ref}>
      <button type="button" className="DashboardTwo__trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {current.label}
        <span className={`DashboardTwo__chevron ${open ? 'DashboardTwo__chevron--open' : ''}`} />
      </button>
      {open && (
        <ul className="DashboardTwo__menu">
          {RANGES.map((r) => (
            <li key={r.key}>
              <button
                type="button"
                className={`DashboardTwo__option ${r.key === active ? 'DashboardTwo__option--active' : ''}`}
                onClick={() => { onSelect(r.key); setOpen(false) }}
              >
                {r.label}
                {r.key === active && <span>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const DashboardTwo = () => {
  const [active, setActive] = useState('30d')
  const range = RANGES.find((r) => r.key === active)

  return (
    <section className="DashboardTwo">
      <div className="DashboardTwo__grid">
        <div className="DashboardTwo__card">
          <header className="DashboardTwo__header">
            <h2 className="DashboardTwo__heading">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3v18h18M8 17v-6M13 17V6M18 17v-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
              Sales Overview
            </h2>
            <div className="DashboardTwo__tabs">
              {RANGES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  aria-pressed={r.key === active}
                  className={`DashboardTwo__tab ${r.key === active ? 'DashboardTwo__tab--active' : ''}`}
                  onClick={() => setActive(r.key)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <RangeDropdown active={active} onSelect={setActive} />
          </header>

          <div className="DashboardTwo__chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart key={active} data={range.data} margin={{ top: 10, right: 14, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="DashboardTwo-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f9e44" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#2f9e44" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ecefea" />
                <XAxis
                  dataKey="x"
                  type="number"
                  domain={['dataMin', 'dataMax']}
                  ticks={range.ticks}
                  tickFormatter={range.format}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <YAxis domain={[0, 400]} ticks={[0, 100, 200, 300, 400]} tickLine={false} axisLine={false} width={36} />
                <Tooltip
                  formatter={(v) => [v, 'Sales']}
                  labelFormatter={range.format}
                  contentStyle={{ borderRadius: 10, border: '1px solid #e3e9df', boxShadow: '0 8px 20px rgba(0,0,0,.1)' }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#14802f"
                  strokeWidth={2.5}
                  fill="url(#DashboardTwo-fill)"
                  dot={{ r: 3.5, fill: '#fff', stroke: '#14802f', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#14802f', stroke: '#fff', strokeWidth: 2 }}
                  animationDuration={1400}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="DashboardTwo__banner">
          <img className="DashboardTwo__image" src={BANNER_IMAGE} alt="Toplife Dairy milk" />
          <div className="DashboardTwo__info">
            <h2 className="DashboardTwo__brand">Toplife <span>Dairy</span></h2>
            <p className="DashboardTwo__tagline">Pure Nutrition, Healthy Life</p>
            <ul className="DashboardTwo__features">
              {FEATURES.map((f) => (
                <li key={f} className="DashboardTwo__feature">
                  <span className="DashboardTwo__check" aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default DashboardTwo