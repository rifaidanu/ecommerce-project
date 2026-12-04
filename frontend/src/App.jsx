import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import CartPage from './pages/CartPage.jsx'

const normalizePath = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path)

export default function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => setPathname(normalizePath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (to) => {
    const target = normalizePath(to)
    if (pathname === target) return
    window.history.pushState({}, '', target)
    setPathname(target)
    window.scrollTo(0, 0)
  }

  if (pathname === '/wishlist') {
    return <WishlistPage onNavigate={navigate} />
  }

  if (pathname === '/cart') {
    return <CartPage onNavigate={navigate} />
  }

  return (
    <div className="min-h-screen">
      <div className="relative bg-navy">
        <Navbar onNavigate={navigate} />
        <Hero />
      </div>
      <Categories />
      <NewArrivals />
    </div>
  )
}
