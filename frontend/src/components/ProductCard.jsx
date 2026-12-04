import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, HeartIcon, StarIcon } from './icons.jsx'
import { formatCount } from '../utils/format.js'

const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')

const arrowBtn =
  'absolute top-1/2 -translate-y-1/2 p-2 text-neutral-900 opacity-0 transition group-hover:opacity-100 hover:scale-110'

// wishlisted / onToggleWishlist (opsional): tombol hati jadi bisa dipakai & terisi saat tersimpan
export default function ProductCard({
  id,
  name,
  category,
  price,
  originalPrice,
  rating,
  reviews,
  sold,
  images,
  isNew,
  onOpen,
  wishlisted = false,
  onToggleWishlist,
}) {
  const [index, setIndex] = useState(0)
  const go = (e, step) => {
    e.stopPropagation()
    setIndex((i) => (i + step + images.length) % images.length)
  }
  const href = `/product/${id}`
  const handleOpen = (e) => {
    if (!onOpen) return
    e.preventDefault()
    onOpen()
  }

  return (
    <article className={`group ${onOpen ? 'cursor-pointer' : ''}`} onClick={handleOpen}>
      <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${name} ${i + 1}`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {isNew && (
          <span className="absolute left-3 top-3 bg-navy px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            NEW
          </span>
        )}
        <button
          type="button"
          aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          aria-pressed={onToggleWishlist ? wishlisted : undefined}
          onClick={(e) => {
            e.stopPropagation()
            onToggleWishlist?.()
          }}
          className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-full bg-white/90 text-navy transition hover:scale-110"
        >
          <HeartIcon className="size-4" fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {images.length > 1 && (
          <>
            <button aria-label="Previous photo" onClick={(e) => go(e, -1)} className={`${arrowBtn} left-1`}>
              <ChevronLeftIcon className="size-6" />
            </button>
            <button aria-label="Next photo" onClick={(e) => go(e, 1)} className={`${arrowBtn} right-1`}>
              <ChevronRightIcon className="size-6" />
            </button>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 opacity-0 transition group-hover:opacity-100">
              {images.map((src, i) => (
                <span
                  key={src}
                  className={`size-1.5 rounded-full ${i === index ? 'bg-navy' : 'bg-navy/30'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="px-3 pb-2 pt-4 md:px-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-navy/60">{category}</p>
        <h3 className="mt-1 text-sm font-semibold md:text-base">
          <a
            href={href}
            onClick={(e) => {
              e.stopPropagation()
              handleOpen(e)
            }}
            className="hover:underline"
          >
            {name}
          </a>
        </h3>
        {rating != null && (
          <p className="mt-1 flex items-center gap-1 text-[11px] md:text-xs">
            <StarIcon className="size-3 text-amber-400" aria-hidden="true" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
            <span className="text-navy/60">({reviews})</span>
            {sold != null && (
              <>
                <span className="mx-0.5 text-navy/30">|</span>
                <span className="text-navy/60">{formatCount(sold)} sold</span>
              </>
            )}
          </p>
        )}
        <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-sm font-bold md:text-base">{formatRupiah(price)}</span>
          {originalPrice > price && (
            <>
              <span className="text-[11px] font-light text-navy/50 line-through md:text-xs">
                {formatRupiah(originalPrice)}
              </span>
              <span className="text-[11px] font-semibold text-red-600 md:text-xs">
                -{Math.round((1 - price / originalPrice) * 100)}%
              </span>
            </>
          )}
        </p>
      </div>
    </article>
  )
}
