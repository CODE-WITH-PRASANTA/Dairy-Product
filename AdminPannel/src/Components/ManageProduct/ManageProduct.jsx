import React, { useEffect, useRef, useState } from 'react'
import './ManageProduct.css'

// Sample data: replace with your API data. `image` takes a photo URL.
const SAMPLE = [
  ['Fresh Milk', 'Milk', 60, 500],
  ['Fresh Paneer', 'Paneer', 220, 300],
  ['Natural Curd', 'Curd', 80, 400],
  ['Cheese', 'Cheese', 350, 200],
  ['Lassi', 'Drinks', 70, 350],
  ['Dahi', 'Dahi', 50, 600],
].map(([name, category, price, stock], i) => ({ id: i + 1, name, category, price, stock, status: 'Active', image: '' }))

const EMOJI = { Milk: '🥛', Paneer: '🧀', Curd: '🥣', Cheese: '🧀', Drinks: '🥤', Dahi: '🥣' }
const WARM = ['Paneer', 'Cheese', 'Dahi']
const PAGE_SIZE = 6

const PATHS = {
  view: 'M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  edit: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
  delete: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
}

const Icon = ({ name }) => (
  <svg className="ManageProduct__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)

const Photo = ({ product, large }) => (
  <span className={`ManageProduct__photo ${large ? 'ManageProduct__photo--large' : ''}`}>
    {product.image ? <img src={product.image} alt={product.name} /> : EMOJI[product.category] || '📦'}
  </span>
)

const Status = ({ value }) => <span className={`ManageProduct__status ManageProduct__status--${value}`}>● {value}</span>

const Category = ({ value }) => (
  <span className={`ManageProduct__category ${WARM.includes(value) ? 'ManageProduct__category--warm' : ''}`}>
    {EMOJI[value]} {value}
  </span>
)

const Dropdown = ({ value, options, onChange }) => {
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
    <div className="ManageProduct__dropdown" ref={ref}>
      <button type="button" className="ManageProduct__trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {value} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="ManageProduct__menu">
          {options.map((o) => (
            <li key={o}>
              <button
                type="button"
                className={`ManageProduct__option ${o === value ? 'ManageProduct__option--active' : ''}`}
                onClick={() => { onChange(o); setOpen(false) }}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const Modal = ({ title, onClose, children }) => {
  const ref = useRef(null)

  // A native dialog keeps keyboard focus inside and closes with Escape
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <dialog
      ref={ref}
      className="ManageProduct__modal"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="ManageProduct__modalBox">
        <header className="ManageProduct__modalHeader">
          <h2>{title}</h2>
          <button type="button" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

const ProductForm = ({ product, onSave, onClose }) => {
  const [form, setForm] = useState(product)
  const [error, setError] = useState('')
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const pickImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result, file }))
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !(Number(form.price) > 0) || form.stock === '' || Number(form.stock) < 0) {
      return setError('Enter a name, a price above 0 and a stock of 0 or more.')
    }
    onSave({ ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) })
  }

  return (
    <form className="ManageProduct__form" onSubmit={submit} noValidate>
      <label className="ManageProduct__field ManageProduct__field--wide">
        Product Name
        <input value={form.name} onChange={(e) => set('name', e.target.value)} />
      </label>
      <label className="ManageProduct__field">
        Category
        <select value={form.category} onChange={(e) => set('category', e.target.value)}>
          {Object.keys(EMOJI).map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="ManageProduct__field">
        Status
        <select value={form.status} onChange={(e) => set('status', e.target.value)}>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </label>
      <label className="ManageProduct__field">
        Price (₹)
        <input type="number" min="0" value={form.price} onChange={(e) => set('price', e.target.value)} />
      </label>
      <label className="ManageProduct__field">
        Stock
        <input type="number" min="0" value={form.stock} onChange={(e) => set('stock', e.target.value)} />
      </label>
      <label className="ManageProduct__field ManageProduct__field--wide">
        Product Image
        <input type="file" accept="image/*" onChange={pickImage} />
      </label>
      {error && <p className="ManageProduct__error">{error}</p>}
      <div className="ManageProduct__modalActions">
        <button type="button" className="ManageProduct__secondary" onClick={onClose}>Cancel</button>
        <button type="submit" className="ManageProduct__primary">Save Product</button>
      </div>
    </form>
  )
}

const ManageProduct = ({ initialProducts = SAMPLE, onAdd, onSave, onDelete }) => {
  const [products, setProducts] = useState(initialProducts)
  const [category, setCategory] = useState('All Categories')
  const [status, setStatus] = useState('All Status')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)

  const filtered = products.filter((p) =>
    (category === 'All Categories' || p.category === category) &&
    (status === 'All Status' || p.status === status) &&
    p.name.toLowerCase().includes(search.trim().toLowerCase()))
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const start = (current - 1) * PAGE_SIZE
  const rows = filtered.slice(start, start + PAGE_SIZE)

  const filter = (setter) => (value) => { setter(value); setPage(1) }
  const close = () => setModal(null)

  const add = () => {
    if (onAdd) return onAdd()
    setModal({ type: 'add', product: { name: '', category: 'Milk', price: '', stock: 0, status: 'Active', image: '' } })
  }

  const save = (product) => {
    const saved = product.id ? product : { ...product, id: Date.now() }
    setProducts((list) => (product.id ? list.map((p) => (p.id === saved.id ? saved : p)) : [...list, saved]))
    onSave?.(saved)
    close()
  }

  const remove = (product) => {
    setProducts((list) => list.filter((p) => p.id !== product.id))
    onDelete?.(product)
    close()
  }

  return (
    <section className="ManageProduct">
      <header className="ManageProduct__header">
        <h1 className="ManageProduct__title">Manage Products</h1>
        <p className="ManageProduct__subtitle">View, edit and organise your dairy products</p>
      </header>

      <div className="ManageProduct__toolbar">
        <Dropdown value={category} options={['All Categories', ...Object.keys(EMOJI)]} onChange={filter(setCategory)} />
        <Dropdown value={status} options={['All Status', 'Active', 'Inactive']} onChange={filter(setStatus)} />
        <label className="ManageProduct__search">
          <Icon name="search" />
          <input type="search" aria-label="Search products" placeholder="Search products..." value={search} onChange={(e) => filter(setSearch)(e.target.value)} />
        </label>
        <button type="button" className="ManageProduct__primary ManageProduct__add" onClick={add}>
          <Icon name="plus" /> Add New Product
        </button>
      </div>

      <div className="ManageProduct__card">
        <table className="ManageProduct__table">
          <thead>
            <tr>
              {['#', 'Product Image', 'Product Name', 'Category', 'Price (₹)', 'Stock', 'Status', 'Actions'].map((h) => <th key={h}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={p.id}>
                <td data-label="#">{start + i + 1}</td>
                <td data-label="Image"><Photo product={p} /></td>
                <td data-label="Name"><strong>{p.name}</strong></td>
                <td data-label="Category"><Category value={p.category} /></td>
                <td data-label="Price">₹{p.price}</td>
                <td data-label="Stock">{p.stock}</td>
                <td data-label="Status"><Status value={p.status} /></td>
                <td data-label="Actions">
                  <div className="ManageProduct__actions">
                    {['view', 'edit', 'delete'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        title={type}
                        aria-label={`${type} ${p.name}`}
                        className={`ManageProduct__action ManageProduct__action--${type}`}
                        onClick={() => setModal({ type, product: p })}
                      >
                        <Icon name={type} />
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="ManageProduct__empty">No products found. Change the filters or search.</p>}

        <footer className="ManageProduct__footer">
          <span>Showing {filtered.length ? start + 1 : 0} to {start + rows.length} of {filtered.length} products</span>
          <nav className="ManageProduct__pages" aria-label="Pagination">
            <button type="button" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)}>‹</button>
            {Array.from({ length: pages }, (_, i) => (
              <button type="button" key={i} className={current === i + 1 ? 'ManageProduct__page--active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
            ))}
            <button type="button" aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)}>›</button>
          </nav>
        </footer>
      </div>

      {modal?.type === 'view' && (
        <Modal title="Product Details" onClose={close}>
          <Photo product={modal.product} large />
          <dl className="ManageProduct__details">
            <dt>Name</dt><dd>{modal.product.name}</dd>
            <dt>Category</dt><dd><Category value={modal.product.category} /></dd>
            <dt>Price</dt><dd>₹{modal.product.price}</dd>
            <dt>Stock</dt><dd>{modal.product.stock}</dd>
            <dt>Status</dt><dd><Status value={modal.product.status} /></dd>
          </dl>
        </Modal>
      )}

      {(modal?.type === 'edit' || modal?.type === 'add') && (
        <Modal title={modal.type === 'add' ? 'Add Product' : 'Edit Product'} onClose={close}>
          <ProductForm product={modal.product} onSave={save} onClose={close} />
        </Modal>
      )}

      {modal?.type === 'delete' && (
        <Modal title="Delete Product" onClose={close}>
          <p>Delete <strong>{modal.product.name}</strong>? This cannot be undone.</p>
          <div className="ManageProduct__modalActions">
            <button type="button" className="ManageProduct__secondary" onClick={close}>Cancel</button>
            <button type="button" className="ManageProduct__danger" onClick={() => remove(modal.product)}>Delete</button>
          </div>
        </Modal>
      )}
    </section>
  )
}

export default ManageProduct