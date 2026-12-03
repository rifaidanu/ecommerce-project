import { HeartIcon, StarIcon } from './icons.jsx'

const img = (id) => `https://images.unsplash.com/${id}?w=500&q=80&auto=format&fit=crop`
const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')

const recommendedProducts = [
  {
    id: 101,
    name: 'Classic Denim Jacket',
    image: img('photo-1576995853123-5a10305d93c0'),
    rating: 4.9,
    reviewsLabel: '8,4k reviews',
    soldLabel: '15k+ Terjual',
    price: 349000,
    originalPrice: 449000,
    colors: ['#1a1361', '#4b4e53', '#98a4b0'],
  },
  {
    id: 102,
    name: 'Minimalist Knit Sweater',
    image: img('photo-1631541909061-71e349d1f203'),
    rating: 4.8,
    reviewsLabel: '5,2k reviews',
    soldLabel: '11k+ Terjual',
    price: 249000,
    originalPrice: 319000,
    colors: ['#1a1361', '#98a4b0'],
  },
  {
    id: 103,
    name: 'Oversized Hoodie Fleece',
    image: img('photo-1556821840-3a63f95609a7'),
    rating: 4.9,
    reviewsLabel: '9,1k reviews',
    soldLabel: '18k+ Terjual',
    price: 299000,
    originalPrice: 369000,
    colors: ['#1a1361', '#4b4e53'],
  },
  {
    id: 104,
    name: 'Oxford Button Shirt',
    image: img('photo-1589310243389-96a5483213a8'),
    rating: 4.7,
    reviewsLabel: '3,8k reviews',
    soldLabel: '9k+ Terjual',
    price: 229000,
    originalPrice: 289000,
    colors: ['#1a1361', '#98a4b0'],
  },
  {
    id: 105,
    name: 'Tailored Wool Blazer',
    image: img('photo-1507679799987-c73779587ccf'),
    rating: 4.8,
    reviewsLabel: '6,5k reviews',
    soldLabel: '10k+ Terjual',
    price: 459000,
    originalPrice: 579000,
    colors: ['#1a1361', '#4b4e53'],
  },
]

export default function YouMightAlsoLike({ wishlistIds = [], onToggleWishlist }) {
  return (
    <section className="mt-14 md:mt-16">
      <h2 className="font-serif text-3xl text-navy md:text-4xl">You Might Also Like</h2>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
        {recommendedProducts.map((product) => {
          const isSaved = wishlistIds.includes(product.id)

          return (
            <article key={product.id} className="group">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-navy">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  aria-label={
                    isSaved
                      ? `Hapus ${product.name} dari wishlist`
                      : `Tambah ${product.name} ke wishlist`
                  }
                  aria-pressed={isSaved}
                  onClick={() => onToggleWishlist?.(product)}
                  className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-full bg-white/90 text-navy transition hover:scale-110"
                >
                  <HeartIcon
                    className="size-4"
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="mt-2.5 px-0.5">
                <h3 className="truncate text-sm font-semibold text-navy">
                  {product.name}
                </h3>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-navy">
                    {formatRupiah(product.price)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-navy/75">
                    <StarIcon className="size-3 text-amber-400" aria-hidden="true" />
                    {product.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
