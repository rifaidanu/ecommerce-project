import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import WishlistItemCard from '../components/WishlistItemCard.jsx'
import YouMightAlsoLike from '../components/YouMightAlsoLike.jsx'
import { ChevronDownIcon, HeartIcon } from '../components/icons.jsx'
import { formatRupiah } from '../utils/format.js'

const initialWishlistItems = [
  {
    id: 1,
    name: 'Urban Windbreaker Jacket',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80&auto=format&fit=crop',
    rating: 4.8,
    reviewsLabel: '12k reviews',
    soldLabel: '20k+ Terjual',
    price: 230000,
    originalPrice: 320000,
    colors: ['#1a1361', '#4b4e53', '#98a4b0'],
    addedOrder: 2,
  },
  {
    id: 2,
    name: 'Urban Windbreaker Jacket',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80&auto=format&fit=crop',
    rating: 4.8,
    reviewsLabel: '12k reviews',
    soldLabel: '20k+ Terjual',
    price: 210000,
    originalPrice: 280000,
    colors: ['#1a1361', '#4b4e53', '#98a4b0'],
    addedOrder: 1,
  },
]

export default function WishlistPage({ onNavigate }) {
  const [items, setItems] = useState(initialWishlistItems)
  const [sortBy, setSortBy] = useState('terbaru')

  const sortedItems = useMemo(() => {
    const copy = [...items]
    if (sortBy === 'termurah') return copy.sort((a, b) => a.price - b.price)
    if (sortBy === 'termahal') return copy.sort((a, b) => b.price - a.price)
    return copy.sort((a, b) => b.addedOrder - a.addedOrder)
  }, [items, sortBy])

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleToggleWishlist = (product) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev.filter((item) => item.id !== product.id)
      }
      const nextOrder = prev.reduce((max, item) => Math.max(max, item.addedOrder), 0) + 1
      return [...prev, { ...product, addedOrder: nextOrder }]
    })
  }

  const wishlistIds = useMemo(() => items.map((item) => item.id), [items])

  const promoSummary = useMemo(() => {
    const onSaleItems = items.filter((item) => item.originalPrice > item.price)
    const totalSavings = onSaleItems.reduce(
      (sum, item) => sum + (item.originalPrice - item.price),
      0
    )
    return {
      totalCount: items.length,
      onSaleCount: onSaleItems.length,
      totalSavings,
    }
  }, [items])

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="wishlist" onNavigate={onNavigate} />

      <main className="page-container pb-16 pt-24 md:pt-28">
        <h1 className="font-serif text-4xl text-navy md:text-[2.75rem]">Wishlist</h1>

        <div className="mt-1 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-navy/80 md:text-base">
                Save your favorite items for later.
              </p>

              <div className="flex items-center gap-2.5">
                <label htmlFor="wishlist-sort" className="text-xs font-medium text-navy/80 md:text-sm">
                  Sort by:
                </label>
                <div className="relative">
                  <select
                    id="wishlist-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="cursor-pointer appearance-none rounded-full border-[1.5px] border-navy bg-transparent py-1 pl-4 pr-9 text-xs font-semibold text-navy focus:outline-none md:text-sm"
                  >
                    <option value="terbaru">Terbaru</option>
                    <option value="termurah">Harga Terendah</option>
                    <option value="termahal">Harga Tertinggi</option>
                  </select>
                  <ChevronDownIcon
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-navy"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {sortedItems.length > 0 ? (
                sortedItems.map((item) => (
                  <WishlistItemCard
                    key={item.id}
                    {...item}
                    onRemove={handleRemove}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-navy/10 bg-white p-8 text-center">
                  <p className="font-serif text-lg text-navy">Wishlist masih kosong</p>
                  <p className="mt-1 text-sm text-navy/65">
                    Simpan produk favoritmu untuk dilihat lagi nanti.
                  </p>
                </div>
              )}
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="flex h-full min-h-80 flex-col justify-between rounded-2xl bg-linear-to-b from-[#d8ddeb] to-[#eef1f8] p-7 md:p-8">
              <div className="flex items-start justify-between gap-3">
                {sortedItems.length > 0 ? (
                  <div className="flex -space-x-3">
                    {sortedItems.slice(0, 3).map((item) => (
                      <img
                        key={item.id}
                        src={item.image}
                        alt={item.name}
                        className="size-12 rounded-xl bg-navy object-cover ring-2 ring-white shadow-xs"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid size-12 place-items-center rounded-xl bg-white/85 text-navy shadow-xs">
                    <HeartIcon className="size-5" />
                  </div>
                )}

                {promoSummary.onSaleCount > 0 ? (
                  <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                    {promoSummary.onSaleCount} item diskon
                  </span>
                ) : promoSummary.totalCount > 0 ? (
                  <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-navy">
                    {promoSummary.totalCount} item tersimpan
                  </span>
                ) : null}
              </div>

              <div className="mt-8">
                <h2 className="font-serif text-3xl leading-[1.08] text-navy md:text-4xl">
                  Don&apos;t miss
                  <br />
                  out!
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/75 md:text-base">
                  {promoSummary.totalSavings > 0
                    ? `Item favoritmu sedang promo dengan total hemat ${formatRupiah(promoSummary.totalSavings)}. Amankan sebelum stok habis.`
                    : promoSummary.totalCount > 0
                      ? 'Your favorite items are waiting. Amankan pilihanmu sebelum stok habis.'
                      : 'Temukan koleksi favoritmu dan simpan untuk dilihat lagi nanti.'}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate?.('/')}
                  className="mt-6 w-full cursor-pointer rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy/90"
                >
                  Lanjut Belanja
                </button>
              </div>
            </div>
          </aside>
        </div>

        <YouMightAlsoLike
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />
      </main>
    </div>
  )
}
