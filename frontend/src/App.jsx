import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import GenderPage from './pages/GenderPage.jsx'
import { getGenderBySlug } from './data/categories.js'

export default function App() {
  // Simpan path + query (?q=...) supaya halaman pencarian ikut ter-update
  const [url, setUrl] = useState(() => window.location.pathname + window.location.search)
  const pathname = url.split('?')[0]
  const searchParams = new URLSearchParams(url.split('?')[1] ?? '')

  useEffect(() => {
    const handlePopState = () => setUrl(window.location.pathname + window.location.search)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (to) => {
    if (window.location.pathname + window.location.search === to) return
    window.history.pushState({}, '', to)
    setUrl(to)
    window.scrollTo(0, 0)
  }

  if (pathname === '/wishlist') {
    return <WishlistPage onNavigate={navigate} />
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
