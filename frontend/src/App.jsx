import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (to) => {
    if (window.location.pathname === to) return
    window.history.pushState({}, '', to)
    setPathname(to)
    window.scrollTo(0, 0)
  }

  if (pathname === '/wishlist') {
    return <WishlistPage onNavigate={navigate} />
  }

  const productMatch = pathname.match(/^\/product\/([^/]+)\/?$/)
  if (productMatch) {
    return <ProductDetailPage productId={productMatch[1]} onNavigate={navigate} />
  }

  return (
    <div className="min-h-screen">
      <div className="relative bg-navy">
        <Navbar onNavigate={navigate} />
        <Hero />
      </div>
      <Categories />
      <NewArrivals onNavigate={navigate} />
    </div>
  )
}
