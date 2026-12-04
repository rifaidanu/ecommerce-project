import { BagIcon, StarIcon, TruckIcon } from './icons.jsx'
import { formatCount, formatRupiah } from '../utils/format.js'

const FREE_SHIPPING_MIN = 200000

export default function ProductInfo({ name, price, originalPrice, rating, reviews, sold }) {
  return (
    <div>
      <h1 className="font-serif text-4xl leading-tight text-navy md:text-5xl">{name}</h1>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-navy md:text-sm">
        {rating != null && (
          <p className="flex items-center gap-1.5">
            <StarIcon className="size-4 text-amber-400" aria-hidden="true" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
            {reviews != null && <span className="text-navy/70">({formatCount(reviews)})</span>}
          </p>
        )}
        {sold != null && (
          <p className="flex items-center gap-1.5 text-navy/70">
            <BagIcon className="size-4 text-navy" aria-hidden="true" />
            <span>{formatCount(sold)} Terjual</span>
          </p>
        )}
      </div>

      <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-serif text-3xl text-navy md:text-4xl">{formatRupiah(price)}</span>
        {originalPrice > price && (
          <>
            <span className="text-sm font-light text-navy/50 line-through md:text-base">
              {formatRupiah(originalPrice)}
            </span>
            <span className="text-sm font-semibold text-red-600 md:text-base">
              -{Math.round((1 - price / originalPrice) * 100)}%
            </span>
          </>
        )}
      </p>

      <div className="mt-8 flex items-center gap-4 bg-[#e3e5f3] px-5 py-4">
        <TruckIcon className="size-9 shrink-0 text-navy" aria-hidden="true" />
        <div>
          <p className="text-sm font-bold text-navy md:text-base">Gratis Ongkir</p>
          <p className="text-xs text-navy/70 md:text-sm">Min. Belanja {formatRupiah(FREE_SHIPPING_MIN)}</p>
        </div>
      </div>
    </div>
  )
}
