import { categories, categorySlug, genders } from '../data/categories.js'
import logoWhite from '../assets/logo-white.png'

// Kategori yang ditampilkan di footer (tidak semua, supaya ringkas)
const featuredCategories = ['T-Shirt', 'Shirt', 'Hoodie', 'Jacket', 'Blouse', 'Knitwear']

// Tahun dihitung sekali saat modul dimuat (bukan di tiap render)
const year = new Date().getFullYear()

const linkClass = 'text-sm text-white/70 transition hover:text-white'

function FooterLink({ to, onNavigate, className = linkClass, children }) {
  const handleClick = (event) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(to)
  }
  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 font-serif text-lg tracking-wide text-white">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  )
}

export default function Footer({ onNavigate }) {
  const shownCategories = categories.filter((c) => featuredCategories.includes(c.name))

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="page-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <FooterLink to="/" onNavigate={onNavigate} className="inline-block transition hover:opacity-85">
            <img src={logoWhite} alt="Dearlywear - Home" className="h-16 w-auto" />
          </FooterLink>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            Curated tops for men and women, from easygoing tees to blazers for formal occasions.
          </p>
        </div>

        <FooterColumn title="Shop">
          {genders.map((g) => (
            <li key={g.slug}>
              <FooterLink to={`/${g.slug}`} onNavigate={onNavigate}>
                {g.label}
              </FooterLink>
            </li>
          ))}
          <li>
            <FooterLink to="/wishlist" onNavigate={onNavigate}>
              Wishlist
            </FooterLink>
          </li>
          <li>
            <FooterLink to="/cart" onNavigate={onNavigate}>
              Cart
            </FooterLink>
          </li>
        </FooterColumn>

        <FooterColumn title="Categories">
          {shownCategories.map((c) => (
            <li key={c.name}>
              <FooterLink to={`/category/${categorySlug(c.name)}`} onNavigate={onNavigate}>
                {c.name}
              </FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Help">
          <li className="text-sm text-white/70">Mon–Fri, 9 AM–5 PM (WIB)</li>
          <li>
            <a href="mailto:dairlywear@shop.id" className={linkClass}>
              dairlywear@shop.id
            </a>
          </li>
          <li className="text-sm text-white/70">Shipping across Indonesia</li>
          <li className="text-sm text-white/70">Easy returns within 7 days</li>
        </FooterColumn>
      </div>

      <div className="border-t border-white/15">
        <div className="page-container flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Dearlywear. All rights reserved.</p>
          <p>Made with love in Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
