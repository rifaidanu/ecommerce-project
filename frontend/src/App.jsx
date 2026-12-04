import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import GenderPage from './pages/GenderPage.jsx'
import { getGenderBySlug } from './data/categories.js'

const normalizePath = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path)

export default function App() {
  // Simpan path + query (?q=...) supaya halaman pencarian ikut ter-update
  const [url, setUrl] = useState(() => window.location.pathname + window.location.search)
  const [rawPath, rawSearch = ''] = url.split('?')
  const pathname = normalizePath(rawPath)
  const searchParams = new URLSearchParams(rawSearch)

  useEffect(() => {
    const handlePopState = () => setUrl(window.location.pathname + window.location.search)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (to) => {
    const [toPath, toSearch] = to.split('?')
    const target = normalizePath(toPath) + (toSearch !== undefined ? `?${toSearch}` : '')
    if (normalizePath(window.location.pathname) + window.location.search === target) return
    window.history.pushState({}, '', target)
    setUrl(target)
    window.scrollTo(0, 0)
  }

  const renderPage = () => {
    if (pathname === '/wishlist') {
      return <WishlistPage onNavigate={navigate} />
    }

    if (pathname === '/cart') {
      return <CartPage onNavigate={navigate} />
    }

    if (pathname === '/checkout') {
      return <CheckoutPage onNavigate={navigate} />
    }

    const productMatch = pathname.match(/^\/product\/([^/]+)\/?$/)
    if (productMatch) {
      return <ProductDetailPage productId={productMatch[1]} onNavigate={navigate} />
    }

    if (pathname === '/search') {
      const query = (searchParams.get('q') ?? '').trim()
      return <SearchPage key={query} query={query} onNavigate={navigate} />
    }

    // /men, /women, /men/t-shirt, /women/blouse
    const genderMatch = pathname.match(/^\/(men|women)(?:\/([^/]+))?\/?$/)
    if (genderMatch) {
      return (
        <GenderPage
          // key per gender (bukan per URL) supaya deretan kategori tetap hidup & bisa beranimasi
          key={genderMatch[1]}
          gender={getGenderBySlug(genderMatch[1])}
          categorySlug={genderMatch[2]}
          onNavigate={navigate}
        />
      )
    }

    const categoryMatch = pathname.match(/^\/category\/([^/]+)\/?$/)
    if (categoryMatch) {
      return <CategoryPage key={categoryMatch[1]} slug={categoryMatch[1]} onNavigate={navigate} />
    }

    return (
      <div className="min-h-screen">
        <div className="relative bg-navy">
          <Navbar onNavigate={navigate} />
          <Hero />
        </div>
        <Categories onNavigate={navigate} />
        <NewArrivals onNavigate={navigate} />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={navigate} />
    </div>
  )
}
