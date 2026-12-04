import { useEffect, useMemo, useState } from 'react'
import { SearchIcon } from './icons.jsx'
import { products } from '../data/products.js'
import { categories, categorySlug } from '../data/categories.js'
import { searchProducts } from '../utils/searchProducts.js'
import { formatRupiah } from '../utils/format.js'
import {
  addRecentSearch,
  clearRecentSearches,
  getRecentSearches,
  removeRecentSearch,
} from '../utils/recentSearches.js'

const POPULAR = ['T-Shirt', 'Hoodie', 'Shirt', 'Jacket', 'Blazer', 'Cardigan', 'Crop Top', 'Polo Shirt']
const SUGGESTION_LIMIT = 5

const sectionTitle = 'text-xs font-semibold uppercase tracking-[0.15em] text-navy/60'

// Layar pencarian penuh untuk HP. `inputRef` dipakai Navbar untuk fokus langsung saat dibuka
export default function SearchOverlay({ open, onClose, onNavigate, inputRef }) {
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState(getRecentSearches)

  const suggestions = useMemo(() => searchProducts(products, query).slice(0, SUGGESTION_LIMIT), [query])
  const totalMatches = useMemo(() => (query.trim() ? searchProducts(products, query).length : 0), [query])

  // Setiap kali dibuka, muat ulang riwayat (bisa bertambah dari pencarian di laptop)
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setRecent(getRecentSearches())
  }

  // Saat terbuka: kunci scroll halaman, Esc untuk menutup
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const go = (path) => {
    onClose()
    setQuery('')
    if (onNavigate) onNavigate(path)
    else window.location.assign(path)
  }

  const submitSearch = (text) => {
    const q = text.trim()
    if (!q) return
    addRecentSearch(q)
    go(`/search?q=${encodeURIComponent(q)}`)
  }

  const hasQuery = query.trim().length > 0

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cari produk"
      inert={!open}
      className={`fixed inset-0 z-70 flex flex-col bg-cream text-navy transition duration-200 ${
        open ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          submitSearch(query)
        }}
        className="flex items-center gap-3 border-b border-navy/15 px-4 py-3"
      >
        <label className="flex flex-1 items-center gap-2 bg-white px-3 py-2.5 ring-1 ring-navy/15 focus-within:ring-navy">
          <SearchIcon className="size-4 shrink-0 text-navy/50" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari produk, warna, kategori…"
            aria-label="Cari produk"
            className="w-full bg-transparent text-sm text-navy placeholder:text-navy/40 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef?.current?.focus()
              }}
              aria-label="Hapus teks"
              className="cursor-pointer text-lg leading-none text-navy/50"
            >
              ×
            </button>
          )}
        </label>
        <button type="button" onClick={onClose} className="cursor-pointer text-sm font-semibold">
          Batal
        </button>
      </form>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        {hasQuery ? (
          suggestions.length > 0 ? (
            <>
              <p className={sectionTitle}>Produk</p>
              <ul className="mt-3 divide-y divide-navy/10">
                {suggestions.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/product/${p.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        addRecentSearch(query)
                        go(`/product/${p.id}`)
                      }}
                      className="flex items-center gap-3 py-3"
                    >
                      <img
                        src={p.images[0]}
                        alt=""
                        loading="lazy"
                        className="size-14 shrink-0 bg-neutral-100 object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{p.name}</span>
                        <span className="block text-xs text-navy/60">
                          {p.category} · {p.type}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-bold">{formatRupiah(p.price)}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => submitSearch(query)}
                className="mt-4 w-full cursor-pointer bg-navy py-3 text-sm font-semibold text-white transition hover:bg-navy/90"
              >
                Lihat semua {totalMatches} hasil untuk “{query.trim()}”
              </button>
            </>
          ) : (
            <p className="mt-10 text-center text-sm text-navy/70">
              Tidak ada produk yang cocok dengan “{query.trim()}”.
            </p>
          )
        ) : (
          <>
            {recent.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center justify-between">
                  <p className={sectionTitle}>Pencarian Terakhir</p>
                  <button
                    type="button"
                    onClick={() => {
                      clearRecentSearches()
                      setRecent([])
                    }}
                    className="cursor-pointer text-xs font-semibold underline underline-offset-2"
                  >
                    Hapus semua
                  </button>
                </div>
                <ul className="mt-2">
                  {recent.map((q) => (
                    <li key={q} className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => submitSearch(q)}
                        className="flex flex-1 cursor-pointer items-center gap-3 py-2.5 text-left text-sm"
                      >
                        <SearchIcon className="size-4 text-navy/40" aria-hidden="true" />
                        {q}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          removeRecentSearch(q)
                          setRecent(getRecentSearches())
                        }}
                        aria-label={`Hapus "${q}" dari riwayat`}
                        className="cursor-pointer px-2 text-lg leading-none text-navy/40"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <p className={sectionTitle}>Kategori Populer</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.filter((name) => categories.some((c) => c.name === name)).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => go(`/category/${categorySlug(name)}`)}
                    className="cursor-pointer border border-navy/30 bg-white px-3 py-1.5 text-xs font-semibold transition hover:border-navy"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  )
}
