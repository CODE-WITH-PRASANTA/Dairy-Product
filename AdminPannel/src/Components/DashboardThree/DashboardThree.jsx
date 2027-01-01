import React, { useEffect, useRef, useState } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import './DashboardThree.css'

const icons = {
  megaphone: <path d="M3 9v6h3l2 6h3l-1.5-6H11l9 5V4l-9 5H3Z" />,
  cart: <path d="M2 3h3.3l.7 3h16l-2.5 9H8L5 5H2V3Zm7 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />,
  pie: <path d="M11 2a10 10 0 1 0 11 11H11V2Zm3 0v8h8a9 9 0 0 0-8-8Z" />,
  box: <path d="m12 2-8.500 4.500L12 11l8.500-4.500L12 2ZM3 8.300v9.200L11 22v-9.500L3 8.300Zm18 0-8 4.200V22l8-4.500V8.300Z" />,
  doc: <path fillRule="evenodd" d="M6 2h8l6 6v14H4V4a2 2 0 0 1 2-2Zm2 10v2h8v-2H8Zm0 4v2h8v-2H8Z" />,
  chat: <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-6 4V5a2 2 0 0 1 2-2Zm0 2v13l3-2h13V5H4Z" />,
}

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icons[name]}</svg>
)

// Replace with API data. Add an `image` URL to a product to show a real photo.
const ACTIVITIES = [
  { icon: 'box', color: '#0d5a24', title: 'New product added', detail: 'Fresh Paneer (1kg)', time: '2 hours ago' },
  { icon: 'doc', color: '#dc9d12', title: 'New blog published', detail: 'Dairy Benefits for Health', time: '3 hours ago' },
  { icon: 'chat', color: '#0d5a24', title: 'New enquiry received', detail: 'From: Ramesh Kumar', time: '5 hours ago' },
]

const PRODUCTS = [
  { type: 'milk', name: 'Pure Cow Milk', sold: '1,248', growth: 20 },
  { type: 'paneer', name: 'Fresh Paneer', sold: '967', growth: 18 },
  { type: 'curd', name: 'Natural Curd', sold: '742', growth: 12 },
]

// This Month matches the design; the other periods are sample values
const PERIODS = {
  'This Month': [78, 12, 10],
  'Last Month': [72, 17, 11],
  'This Year': [69, 18, 13],
}
const STAT_NAMES = ['Products', 'Blogs', 'Enquiries']
const COLORS = ['#0d6b2c', '#dc9d12', '#0b4a58']

const Thumb = ({ type, image, name }) => {
  if (image) return <img className="DashboardThree__thumb" src={image} alt={name} />
  return (
    <svg className="DashboardThree__thumb" viewBox="0 0 48 40" aria-hidden="true">
      {type === 'milk' && (
        <>
          <path d="M16 7h16l-2.500 28h-11Z" fill="#fff" stroke="#c9cfc8" />
          <ellipse cx="24" cy="12" rx="7" ry="2" fill="#f1efe4" />
        </>
      )}
      {type === 'paneer' && (
        <g fill="#fdf3d2" stroke="#dcc789">
          <path d="M8 22h14v11H8zM24 22h15v11H24zM16 10h15v12H16z" />
        </g>
      )}
      {type === 'curd' && (
        <>
          <path d="M8 18h32c0 12-7 18-16 18S8 30 8 18Z" fill="#9a4f2c" />
          <ellipse cx="24" cy="18" rx="16" ry="7" fill="#fffdf6" stroke="#9a4f2c" strokeWidth="2" />
        </>
      )}
    </svg>
  )
}

const CardHeader = ({ icon, title, children }) => (
  <header className="DashboardThree__header">
    <h2 className="DashboardThree__heading">
      <Icon name={icon} />
      {title}
    </h2>
    {children}
  </header>
)

const PeriodDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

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
    <div className="DashboardThree__dropdown" ref={ref}>
      <button type="button" className="DashboardThree__trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {value} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="DashboardThree__menu">
          {Object.keys(PERIODS).map((p) => (
            <li key={p}>
              <button
                type="button"
                className={`DashboardThree__option ${p === value ? 'DashboardThree__option--active' : ''}`}
                onClick={() => { onChange(p); setOpen(false) }}
              >
                {p}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const DashboardThree = ({ onViewActivities, onViewProducts }) => {
  const [period, setPeriod] = useState('This Month')
  const data = PERIODS[period].map((value, i) => ({ name: STAT_NAMES[i], value }))

  return (
    <section className="DashboardThree">
      <div className="DashboardThree__grid">
        <div className="DashboardThree__card">
          <CardHeader icon="megaphone" title="Recent Activities">
            <button type="button" className="DashboardThree__view" onClick={onViewActivities}>View All →</button>
          </CardHeader>
          <ul className="DashboardThree__list">
            {ACTIVITIES.map((a) => (
              <li key={a.title} className="DashboardThree__activity">
                <span className="DashboardThree__badge" style={{ background: a.color }}>
                  <Icon name={a.icon} />
                </span>
                <div className="DashboardThree__text">
                  <strong>{a.title}</strong>
                  <span>{a.detail}</span>
                </div>
                <span className="DashboardThree__time">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="DashboardThree__card">
          <CardHeader icon="cart" title="Top Products">
            <button type="button" className="DashboardThree__view" onClick={onViewProducts}>View All →</button>
          </CardHeader>
          <ul className="DashboardThree__list">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="DashboardThree__product">
                <Thumb {...p} />
                <div className="DashboardThree__text">
                  <strong>{p.name}</strong>
                  <span>{p.sold} sold</span>
                </div>
                <span className="DashboardThree__growth">↑ {p.growth}%</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="DashboardThree__card DashboardThree__card--stats">
          <CardHeader icon="pie" title="Quick Stats">
            <PeriodDropdown value={period} onChange={setPeriod} />
          </CardHeader>
          <div className="DashboardThree__stats">
            <figure className="DashboardThree__figure">
              <div className="DashboardThree__chart">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data} dataKey="value" innerRadius="70%" outerRadius="100%" startAngle={90} endAngle={-270} stroke="none">
                      {data.map((d, i) => <Cell key={d.name} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} wrapperStyle={{ zIndex: 5 }} />
                  </PieChart>
                </ResponsiveContainer>
                <strong className="DashboardThree__total">{data[0].value}%</strong>
              </div>
              <figcaption>Overall Growth</figcaption>
            </figure>
            <ul className="DashboardThree__legend">
              {data.map((d, i) => (
                <li key={d.name}>
                  <i style={{ background: COLORS[i] }} />
                  {d.name}
                  <b>{d.value}%</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardThree