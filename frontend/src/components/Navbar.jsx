import { CartIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './icons.jsx'

const iconBtn =
  'cursor-pointer text-white/90 transition hover:text-white hover:scale-110'

export default function Navbar({ activePage = 'home', onNavigate }) {
  const handleNavClick = (event, path) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-black/30 via-black/10 via-60% to-transparent pb-6">
      <div className="page-container flex items-center justify-between gap-6 py-4">
        <nav className="flex items-center gap-6 font-serif text-lg tracking-wide text-white">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="transition hover:text-white/70"
          >
            MAN
          </a>
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="transition hover:text-white/70"
          >
            WOMAN
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <label className="hidden w-60 items-center rounded-sm bg-neutral-100 px-3 py-2 sm:flex">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent text-sm text-neutral-700 placeholder:text-neutral-500 focus:outline-none"
            />
            <SearchIcon className="size-4 text-neutral-500" />
          </label>

          <button
            type="button"
            aria-label="Wishlist"
            aria-current={activePage === 'wishlist' ? 'page' : undefined}
            onClick={() => onNavigate?.('/wishlist')}
            className={iconBtn}
          >
            <HeartIcon className="size-5" />
          </button>
          <button type="button" aria-label="Akun" className={iconBtn}>
            <UserIcon className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Keranjang"
            aria-current={activePage === 'cart' ? 'page' : undefined}
            onClick={() => onNavigate?.('/cart')}
            className={iconBtn}
          >
            <CartIcon className="size-5" />
          </button>
          <button type="button" aria-label="Menu" className={iconBtn}>
            <MenuIcon className="size-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
