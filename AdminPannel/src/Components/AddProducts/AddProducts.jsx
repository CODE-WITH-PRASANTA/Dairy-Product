import React, { useEffect, useRef, useState } from 'react'
import { useEditor, useEditorState, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import TextAlign from '@tiptap/extension-text-align'
import { Placeholder } from '@tiptap/extensions'
import './AddProducts.css'

const CATEGORIES = ['Milk', 'Paneer', 'Curd', 'Ghee', 'Butter', 'Sweets']
const MAX_IMAGES = 6
const MAX_SIZE = 5 * 1024 * 1024
const EMPTY = { name: '', category: '', price: '', originalPrice: '', stock: 0, active: true, shortDescription: '' }

const PATHS = {
  photo: 'M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M15.5 9h.01',
  box: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  upload: 'M7 18a5 5 0 1 1 .5-10 6 6 0 0 1 11 2 4 4 0 0 1-.5 8M12 20v-8M9 15l3-3 3 3',
  folder: 'M3 6h6l2 2h10v11H3z',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  save: 'M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6',
  back: 'M9 7l-5 5 5 5M4 12h11a5 5 0 0 1 5 5v1',
  bullet: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  ordered: 'M10 6h10M10 12h10M10 18h10M4 4h1v5M3.500 15h2l-2 4h2',
  link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  left: 'M4 6h16M4 10h10M4 14h16M4 18h10',
  center: 'M4 6h16M7 10h10M4 14h16M7 18h10',
}

const Icon = ({ name }) => (
  <svg className="AddProducts__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)

const Field = ({ label, required, error, wide, children }) => (
  <div className={`AddProducts__field ${wide ? 'AddProducts__field--wide' : ''}`}>
    <span className="AddProducts__label">
      {label} {required && <b className="AddProducts__required">*</b>}
    </span>
    {children}
    {error && <small className="AddProducts__error">{error}</small>}
  </div>
)

const CategoryDropdown = ({ value, onChange }) => {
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
    <div className="AddProducts__dropdown" ref={ref}>
      <button type="button" className="AddProducts__input AddProducts__trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {value || 'Select Category'}
        <span className={`AddProducts__chevron ${open ? 'AddProducts__chevron--open' : ''}`} />
      </button>
      {open && (
        <ul className="AddProducts__menu">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button
                type="button"
                className={`AddProducts__option ${c === value ? 'AddProducts__option--active' : ''}`}
                onClick={() => { onChange(c); setOpen(false) }}
              >
                {c} {c === value && <span>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const TextEditor = ({ onChange }) => {
  const fileRef = useRef(null)
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      Image.configure({ allowBase64: true }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({ placeholder: 'Enter product description...' }),
    ],
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? '' : editor.getHTML()),
  })

  const active = useEditorState({
    editor,
    selector: ({ editor }) => editor && {
      bold: editor.isActive('bold'),
      italic: editor.isActive('italic'),
      underline: editor.isActive('underline'),
      bullet: editor.isActive('bulletList'),
      ordered: editor.isActive('orderedList'),
      link: editor.isActive('link'),
      left: editor.isActive({ textAlign: 'left' }),
      center: editor.isActive({ textAlign: 'center' }),
    },
  })

  if (!editor) return null
  const run = () => editor.chain().focus()

  const toggleLink = () => {
    if (editor.isActive('link')) return run().unsetLink().run()
    const url = window.prompt('Enter link URL')?.trim()
    if (!url) return
    const href = /^(https?:|mailto:)/i.test(url) ? url : `https://${url}`
    if (editor.state.selection.empty) {
      run().insertContent({ type: 'text', text: url, marks: [{ type: 'link', attrs: { href } }] }).run()
    } else {
      run().setLink({ href }).run()
    }
  }

  const addImage = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file || !file.type.startsWith('image/') || file.size > MAX_SIZE) return
    const reader = new FileReader()
    reader.onload = () => run().setImage({ src: reader.result }).run()
    reader.readAsDataURL(file)
  }

  const tools = [
    ['bold', <b>B</b>, () => run().toggleBold().run()],
    ['italic', <i>I</i>, () => run().toggleItalic().run()],
    ['underline', <u>U</u>, () => run().toggleUnderline().run()],
    ['bullet', <Icon name="bullet" />, () => run().toggleBulletList().run()],
    ['ordered', <Icon name="ordered" />, () => run().toggleOrderedList().run()],
    ['link', <Icon name="link" />, toggleLink],
    ['image', <Icon name="photo" />, () => fileRef.current.click()],
    ['left', <Icon name="left" />, () => run().setTextAlign('left').run()],
    ['center', <Icon name="center" />, () => run().setTextAlign('center').run()],
  ]

  return (
    <div className="AddProducts__editor">
      <div className="AddProducts__toolbar">
        {tools.map(([key, content, action]) => (
          <button
            key={key}
            type="button"
            title={key}
            aria-label={key}
            className={`AddProducts__tool ${active?.[key] ? 'AddProducts__tool--active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={action}
          >
            {content}
          </button>
        ))}
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={addImage} />
      </div>
      <EditorContent editor={editor} className="AddProducts__content" />
    </div>
  )
}

const AddProducts = ({ onSave, onCancel }) => {
  const [form, setForm] = useState(EMPTY)
  const [description, setDescription] = useState('')
  const [images, setImages] = useState([])
  const [selected, setSelected] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const inputRef = useRef(null)
  const imagesRef = useRef(images)
  imagesRef.current = images

  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url)), [])

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
    setMessage('')
  }
  const bind = (key) => ({ value: form[key], onChange: (e) => set(key, e.target.value), 'aria-label': key })

  const addFiles = (list) => {
    const files = Array.from(list)
    const valid = files.filter((f) => f.type.startsWith('image/') && f.size <= MAX_SIZE)
    const accepted = valid.slice(0, MAX_IMAGES - images.length)
    setImages([...images, ...accepted.map((file) => ({ file, url: URL.createObjectURL(file) }))])
    setErrors((e) => ({
      ...e,
      images: accepted.length < files.length ? `Only images up to 5 MB, maximum ${MAX_IMAGES}. Some files were skipped.` : '',
    }))
  }

  const removeImage = (index) => {
    URL.revokeObjectURL(images[index].url)
    setImages(images.filter((_, i) => i !== index))
    setSelected(0)
  }

  const reset = () => {
    images.forEach((i) => URL.revokeObjectURL(i.url))
    setImages([])
    setSelected(0)
    setForm(EMPTY)
    setDescription('')
    setErrors({})
    setResetKey((k) => k + 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Enter the product name'
    if (!form.category) found.category = 'Select a category'
    if (!(Number(form.price) > 0)) found.price = 'Enter a price above 0'
    if (form.stock === '' || Number(form.stock) < 0) found.stock = 'Enter 0 or more'
    if (!images.length) found.images = 'Add at least one image'
    setErrors(found)
    setMessage('')
    if (Object.keys(found).length) return
    if (!onSave) return setMessage('Pass an onSave function to store this product.')

    setSaving(true)
    try {
      await onSave({ ...form, description, images: images.map((i) => i.file) })
      reset()
      setMessage('Product saved')
    } catch {
      setMessage('Could not save the product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const preview = images[selected]

  return (
    <form className="AddProducts" onSubmit={handleSubmit} noValidate>
      <header className="AddProducts__header">
        <h1 className="AddProducts__title">Add Product</h1>
      </header>

      <div className="AddProducts__grid">
        <section className="AddProducts__panel">
          <h2 className="AddProducts__heading"><Icon name="photo" /> Product Image</h2>
          <div
            className={`AddProducts__drop ${dragging ? 'AddProducts__drop--active' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}
          >
            <span className="AddProducts__cloud"><Icon name="upload" /></span>
            <strong>Drag &amp; Drop Image Here</strong>
            <span>or</span>
            <button type="button" className="AddProducts__choose" onClick={() => inputRef.current.click()}>
              <Icon name="folder" /> Choose File
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => { addFiles(e.target.files); e.target.value = '' }}
            />
          </div>
          {errors.images && <small className="AddProducts__error">{errors.images}</small>}

          <span className="AddProducts__label">Image Preview:</span>
          <div className="AddProducts__preview">
            {preview ? (
              <>
                <img src={preview.url} alt={preview.file.name} />
                <button type="button" className="AddProducts__remove" aria-label="Delete image" onClick={() => removeImage(selected)}>
                  <Icon name="trash" />
                </button>
              </>
            ) : (
              <span>No image selected</span>
            )}
          </div>
          <div className="AddProducts__thumbs">
            {images.map((img, i) => (
              <button
                type="button"
                key={img.url}
                className={`AddProducts__thumb ${i === selected ? 'AddProducts__thumb--active' : ''}`}
                onClick={() => setSelected(i)}
              >
                <img src={img.url} alt={img.file.name} />
              </button>
            ))}
          </div>
        </section>

        <section className="AddProducts__panel">
          <h2 className="AddProducts__heading"><Icon name="box" /> Product Details</h2>
          <div className="AddProducts__fields">
            <Field label="Product Name" required error={errors.name}>
              <input className="AddProducts__input" placeholder="Enter product name..." {...bind('name')} />
            </Field>
            <Field label="Category" required error={errors.category}>
              <CategoryDropdown value={form.category} onChange={(v) => set('category', v)} />
            </Field>
            <Field label="Price (₹)" required error={errors.price}>
              <input className="AddProducts__input" type="number" min="0" placeholder="Enter price..." {...bind('price')} />
            </Field>
            <Field label="Original Price (₹)">
              <input className="AddProducts__input" type="number" min="0" placeholder="Enter original price..." {...bind('originalPrice')} />
            </Field>
            <Field label="Stock Quantity" required error={errors.stock}>
              <input className="AddProducts__input" type="number" min="0" {...bind('stock')} />
            </Field>
            <Field label="Status">
              <label className="AddProducts__switch">
                <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} />
                <span className="AddProducts__slider" />
                {form.active ? 'Active' : 'Inactive'}
              </label>
            </Field>
            <Field label="Short Description" wide>
              <textarea className="AddProducts__input AddProducts__textarea" placeholder="Enter short description..." {...bind('shortDescription')} />
            </Field>
            <Field label="Full Description" wide>
              <TextEditor key={resetKey} onChange={setDescription} />
            </Field>
          </div>
        </section>
      </div>

      <footer className="AddProducts__footer">
        <button type="submit" className="AddProducts__save" disabled={saving}>
          <Icon name="save" /> {saving ? 'Saving...' : 'Save Product'}
        </button>
        <button type="button" className="AddProducts__cancel" onClick={() => { reset(); setMessage(''); onCancel?.() }}>
          <Icon name="back" /> Cancel
        </button>
        <span className="AddProducts__message" role="status">{message}</span>
      </footer>
    </form>
  )
}

export default AddProducts