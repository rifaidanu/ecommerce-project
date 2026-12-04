import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import CartItemCard from '../components/CartItemCard.jsx'
import OrderDetails from '../components/OrderDetails.jsx'
import YouMightAlsoLike from '../components/YouMightAlsoLike.jsx'
import { saveCheckoutItems } from '../utils/checkout.js'

const initialCartItems = [
  {
    id: 1,
    name: 'Cozy Knit Cardigan',
    variant: 'Navy / M',
    image:
      'https://images.unsplash.com/photo-1610288311735-39b7facbd095?w=400&q=80&auto=format&fit=crop',
    price: 165000,
    originalPrice: 250000,
    quantity: 1,
    selected: true,
  },
  {
    id: 2,
    name: 'Softline Cropped Jacket',
    variant: 'Maroon / M',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80&auto=format&fit=crop',
    price: 180000,
    originalPrice: 230000,
    quantity: 1,
    selected: true,
  },
]

export default function CartPage({ onNavigate }) {
  const [items, setItems] = useState(initialCartItems)
  const [wishlistIds, setWishlistIds] = useState([])

  const handleToggleWishlist = (product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    )
  }

  const handleToggleSelect = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    )
  }

  const handleQuantityChange = (id, nextQty) => {
    if (nextQty < 1) return
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: nextQty } : item
      )
    )
  }

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const summary = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        if (!item.selected) return acc
        const qty = item.quantity
        const orig = item.originalPrice ?? item.price
        acc.totalCount += qty
        acc.originalTotal += orig * qty
        acc.subtotal += item.price * qty
        acc.discountTotal += Math.max(0, orig - item.price) * qty
        return acc
      },
      { totalCount: 0, originalTotal: 0, discountTotal: 0, subtotal: 0 }
    )
  }, [items])

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="cart" onNavigate={onNavigate} />

      <main className="page-container pb-16 pt-24 md:pt-28">
        <h1 className="font-serif text-4xl text-navy md:text-[2.75rem]">Your Cart</h1>
        <p className="mt-1 text-sm text-navy/80 md:text-base">
          Review your items before checkout.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="space-y-4 lg:col-span-8">
            {items.length > 0 ? (
              items.map((item) => (
                <CartItemCard
                  key={item.id}
                  {...item}
                  onToggleSelect={handleToggleSelect}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))
            ) : (
              <div className="rounded-2xl border border-navy/10 bg-white p-8 text-center">
                <p className="font-serif text-lg text-navy">Your cart is empty</p>
                <p className="mt-1 text-sm text-navy/65">
                  Add some products to continue to checkout.
                </p>
              </div>
            )}
          </section>

          <OrderDetails
            {...summary}
            onCheckout={() => {
              // Bawa item yang dicentang ke halaman checkout
              saveCheckoutItems(items.filter((item) => item.selected))
              onNavigate?.('/checkout')
            }}
            onBackToShopping={() => onNavigate?.('/')}
          />
        </div>

        <YouMightAlsoLike
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={onNavigate}
        />
      </main>
    </div>
  )
}
