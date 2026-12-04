import ProductCard from './ProductCard.jsx'
import { colorHex, products } from '../data/products.js'
import { formatCount } from '../utils/format.js'
import { productColors } from '../utils/productFilters.js'

const LIMIT = 8 // 4 kolom x 2 baris (2 kolom x 4 baris di HP)

// Rekomendasi: produk terlaris
const recommended = [...products].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0)).slice(0, LIMIT)

// Id wishlist dibuat unik supaya tidak bentrok dengan item contoh di halaman Wishlist
const wishlistId = (product) => `product-${product.id}`

// Ubah produk ke format item yang dipakai WishlistItemCard
const toWishlistItem = (product) => ({
  id: wishlistId(product),
  name: product.name,
  image: product.images[0],
  rating: product.rating,
  reviewsLabel: `${formatCount(product.reviews ?? 0)} reviews`,
  soldLabel: `${formatCount(product.sold ?? 0)} sold`,
  price: product.price,
  originalPrice: product.originalPrice,
  colors: productColors(product).map((c) => colorHex[c]).filter(Boolean),
})

// Tampilan sama dengan New Arrivals di beranda
export default function YouMightAlsoLike({ wishlistIds = [], onToggleWishlist, onNavigate }) {
  return (
    <section className="mt-14 md:mt-16">
      <h2 className="font-serif text-3xl text-navy md:text-4xl">You Might Also Like</h2>

      <div className="mt-6 grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {recommended.map((p) => (
          <ProductCard
            key={p.id}
            {...p}
            onOpen={onNavigate ? () => onNavigate(`/product/${p.id}`) : undefined}
            wishlisted={wishlistIds.includes(wishlistId(p))}
            onToggleWishlist={onToggleWishlist ? () => onToggleWishlist(toWishlistItem(p)) : undefined}
          />
        ))}
      </div>
    </section>
  )
}
