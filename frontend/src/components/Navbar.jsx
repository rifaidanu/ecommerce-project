import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CartIcon, HeartIcon, SearchIcon } from './icons.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import { addRecentSearch } from '../utils/recentSearches.js'
import logoWhite from '../assets/logo-white.png'

const iconBtn = 'cursor-pointer text-white/90 transition hover:text-white hover:scale-110'

// `children` (opsional) = baris tambahan di bawah navbar yang ikut menempel.
// Kalau ada, latar navbar jadi navy solid supaya isinya tetap terbaca saat di-scroll.
export default function Navbar({ activePage = 'home', onNavigate, children }) {
  // Isi awal kotak pencarian = kata kunci di URL (kalau sedang di halaman pencarian)
  const currentQuery =
    window.location.pathname === '/search' ? (new URLSearchParams(window.location.search).get('q') ?? '') : ''

  // Layar pencarian penuh (HP)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchInputRef = useRef(null)
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const openSearch = () => {
    // flushSync agar input langsung bisa difokus di klik yang sama (keyboard HP ikut muncul)
    flushSync(() => setSearchOpen(true))
    searchInputRef.current?.focus()
  }

  const handleSearch = (event) => {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('q').toString().trim()
    if (!query) return
    addRecentSearch(query)
    const path = `/search?q=${encodeURIComponent(query)}`
    if (onNavigate) onNavigate(path)
    else window.location.assign(path)
  }

  const handleNavClick = (event, path) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 ${
          children
            ? 'bg-navy shadow-md'
            : 'bg-linear-to-b from-black/30 via-black/10 via-60% to-transparent pb-6'
        }`}
      >
        <div className="page-container grid grid-cols-[1fr_auto_1fr] items-center gap-6 py-4">
          <nav className="flex items-center gap-6 justify-self-start font-serif text-lg tracking-wide text-white">
            {[
              ['men', 'MAN'],
              ['women', 'WOMAN'],
            ].map(([slug, label]) => {
              const active = activePage === slug
              return (
                <a
                  key={slug}
                  href={`/${slug}`}
                  onClick={(e) => handleNavClick(e, `/${slug}`)}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b-2 pb-0.5 transition hover:text-white/70 ${
                    active ? 'border-white' : 'border-transparent'
                  }`}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          <a href="/" onClick={(e) => handleNavClick(e, '/')} aria-label="Dearlywear - Home" className="block">
            <img
              src={logoWhite}
              alt="Dearlywear"
              className="h-10 w-auto transition hover:opacity-85"
            />
          </a>

          <div className="flex items-center gap-4 justify-self-end">
            <form
              role="search"
              action="/search"
              onSubmit={handleSearch}
              className="hidden w-60 items-center rounded-sm bg-neutral-100 px-3 py-2 sm:flex"
            >
              <input
                key={currentQuery}
                type="search"
                name="q"
                defaultValue={currentQuery}
                placeholder="Search"
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-neutral-700 placeholder:text-neutral-500 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <button type="submit" aria-label="Search" className="cursor-pointer">
                <SearchIcon className="size-4 text-neutral-500" />
              </button>
            </form>

            {/* HP: ikon pencarian membuka layar pencarian penuh */}
            <button
              type="button"
              aria-label="Search products"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              onClick={openSearch}
              className={`${iconBtn} sm:hidden`}
            >
              <SearchIcon className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              aria-current={activePage === 'wishlist' ? 'page' : undefined}
              onClick={() => onNavigate?.('/wishlist')}
              className={iconBtn}
            >
              <HeartIcon className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Cart"
              aria-current={activePage === 'cart' ? 'page' : undefined}
              onClick={() => onNavigate?.('/cart')}
              className={iconBtn}
            >
              <CartIcon className="size-5" />
            </button>
          </div>
        </div>

        {children && (
          <div className="border-t border-white/15">
            <div className="page-container py-2.5">{children}</div>
          </div>
        )}
      </header>

      <SearchOverlay
        open={searchOpen}
        onClose={closeSearch}
        onNavigate={onNavigate}
        inputRef={searchInputRef}
      />
    </>
  )
}
