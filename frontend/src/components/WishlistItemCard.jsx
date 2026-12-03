import { useState } from 'react'
import { BagIcon, CartIcon, StarIcon, TrashIcon } from './icons.jsx'

const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')

export default function WishlistItemCard({
  id,
  name,
  image,
  rating,
  reviewsLabel,
  soldLabel,
  price,
  originalPrice,
  colors = [],
  onRemove,
  onMoveToCart,
}) {
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? null)
  const [addedToCart, setAddedToCart] = useState(false)

  const discount =
    originalPrice && originalPrice > price
      ? Math.round((1 - price / originalPrice) * 100)
      : 0

  const handleMoveToCart = () => {
    setAddedToCart(true)
    onMoveToCart?.(id, selectedColor)
    window.setTimeout(() => setAddedToCart(false), 1800)
  }

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-4 shadow-xs sm:flex-row sm:items-stretch sm:justify-between md:p-5">
      <div className="flex flex-1 gap-4 md:gap-5">
        <div className="size-28 shrink-0 overflow-hidden rounded-xl bg-navy sm:size-32 md:size-34">
          {image && (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div>
            <h2 className="font-serif text-base font-semibold text-navy sm:text-lg">
              {name}
            </h2>

            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy/75">
              <span className="inline-flex items-center gap-1">
                <StarIcon className="size-3.5 text-amber-400" aria-hidden="true" />
                <span className="font-medium text-navy">{rating.toFixed(1)}</span>
                <span>({reviewsLabel})</span>
              </span>

              <span className="inline-flex items-center gap-1">
                <BagIcon className="size-3.5 text-navy/70" aria-hidden="true" />
                <span>{soldLabel}</span>
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="font-serif text-lg font-bold text-navy sm:text-xl">
                {formatRupiah(price)}
              </span>

              {originalPrice > price && (
                <>
                  <span className="text-xs text-navy/40 line-through">
                    {formatRupiah(originalPrice)}
                  </span>
                  <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>
          </div>

          {colors.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              {colors.map((color) => {
                const isSelected = selectedColor === color
                return (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Pilih warna ${color}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color }}
                    className={`size-5 cursor-pointer rounded-full transition ${
                      isSelected
                        ? 'ring-2 ring-navy ring-offset-2 ring-offset-white'
                        : 'hover:scale-110'
                    }`}
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-between">
        <button
          type="button"
          aria-label={`Hapus ${name} dari wishlist`}
          onClick={() => onRemove?.(id)}
          className="cursor-pointer p-1 text-navy/80 transition hover:text-red-600"
        >
          <TrashIcon className="size-5" />
        </button>

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleMoveToCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-navy px-5 py-2 text-xs font-semibold text-white transition hover:bg-navy/90"
          >
            <CartIcon className="size-4" />
            <span>{addedToCart ? 'Ditambahkan!' : 'Pindahkan ke Keranjang'}</span>
          </button>

          <button
            type="button"
            onClick={() => onRemove?.(id)}
            className="mt-1.5 cursor-pointer text-xs font-semibold text-navy transition hover:underline"
          >
            Hapus dari Wishlist
          </button>
        </div>
      </div>
    </article>
  )
}
