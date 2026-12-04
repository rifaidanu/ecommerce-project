import { CheckIcon, TrashIcon } from './icons.jsx'

const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')

export default function CartItemCard({
  id,
  name,
  variant,
  image,
  price,
  originalPrice,
  quantity,
  selected,
  onToggleSelect,
  onQuantityChange,
  onRemove,
}) {
  const discount =
    originalPrice && originalPrice > price
      ? Math.round((1 - price / originalPrice) * 100)
      : 0

  const lineTotal = price * quantity

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between md:p-5">
      <div className="flex flex-1 items-center gap-3.5 sm:gap-4">
        <button
          type="button"
          role="checkbox"
          aria-checked={selected}
          aria-label={`Select ${name}`}
          onClick={() => onToggleSelect?.(id)}
          className={`grid size-5 shrink-0 cursor-pointer place-items-center rounded-sm border transition ${
            selected
              ? 'border-navy bg-navy text-white'
              : 'border-navy/35 bg-white text-transparent hover:border-navy'
          }`}
        >
          <CheckIcon className="size-3.5" aria-hidden="true" />
        </button>

        <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-navy sm:size-28">
          {image && (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-base font-semibold text-navy sm:text-lg">
            {name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-navy/75">{variant}</p>

          <p className="mt-2 font-serif text-lg font-bold text-navy sm:text-xl">
            {formatRupiah(price)}
          </p>

          {originalPrice > price && (
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-navy/40 line-through">
                {formatRupiah(originalPrice)}
              </span>
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                {discount}% OFF
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-6 sm:self-stretch">
        <div
          className="inline-flex items-center rounded-full border border-navy/15 bg-white text-navy"
          role="group"
          aria-label={`Quantity of ${name}`}
        >
          <button
            type="button"
            aria-label={`Decrease quantity of ${name}`}
            disabled={quantity <= 1}
            onClick={() => onQuantityChange?.(id, quantity - 1)}
            className="cursor-pointer rounded-l-full px-3 py-1 text-sm font-medium transition hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            -
          </button>
          <span className="min-w-8 border-x border-navy/15 px-2.5 py-1 text-center text-xs font-semibold sm:text-sm">
            {quantity}
          </span>
          <button
            type="button"
            aria-label={`Increase quantity of ${name}`}
            onClick={() => onQuantityChange?.(id, quantity + 1)}
            className="cursor-pointer rounded-r-full px-3 py-1 text-sm font-medium transition hover:bg-navy/5"
          >
            +
          </button>
        </div>

        <div className="flex flex-col items-end justify-between sm:h-full sm:py-0.5">
          <button
            type="button"
            aria-label={`Remove ${name} from cart`}
            onClick={() => onRemove?.(id)}
            className="cursor-pointer p-1 text-navy/80 transition hover:text-red-600"
          >
            <TrashIcon className="size-5" />
          </button>

          <p className="whitespace-nowrap font-serif text-sm font-bold text-navy sm:text-base">
            {formatRupiah(lineTotal)}
          </p>
        </div>
      </div>
    </article>
  )
}
