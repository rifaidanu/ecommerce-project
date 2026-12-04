const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')

export default function OrderDetails({
  totalCount,
  originalTotal,
  discountTotal,
  subtotal,
  onCheckout,
  onBackToShopping,
}) {
  const itemsLabel = totalCount === 1 ? '1 item' : `${totalCount} items`

  return (
    <aside className="lg:col-span-4">
      <div className="rounded-2xl border border-navy/35 bg-[#eaedf5] p-6 md:p-7">
        <h2 className="font-serif text-xl font-bold text-navy md:text-2xl">
          Order Details
        </h2>

        <dl className="mt-5 space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-navy/75">Original Price ({itemsLabel})</dt>
            <dd className="font-bold text-navy">{formatRupiah(originalTotal)}</dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-navy/75">Discount</dt>
            <dd className="font-bold text-navy">{formatRupiah(discountTotal)}</dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-navy/75">Subtotal ({itemsLabel})</dt>
            <dd className="font-bold text-navy">{formatRupiah(subtotal)}</dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-navy/75">Estimated shipping</dt>
            <dd className="font-bold text-navy">FREE</dd>
          </div>
        </dl>

        <div className="my-5 border-t border-navy/20" />

        <div className="flex items-baseline justify-between gap-4">
          <span className="font-serif text-lg font-bold text-navy sm:text-xl">
            Total Payment
          </span>
          <span className="font-serif text-lg font-bold text-navy sm:text-xl">
            {formatRupiah(subtotal)}
          </span>
        </div>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            disabled={totalCount === 0}
            onClick={onCheckout}
            className="w-full cursor-pointer rounded-full bg-navy px-6 py-3 text-xs font-semibold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          >
            Checkout Now
          </button>

          <button
            type="button"
            onClick={onBackToShopping}
            className="w-full cursor-pointer rounded-full border-[1.5px] border-navy bg-white px-6 py-3 text-xs font-semibold text-navy transition hover:bg-navy/5 sm:text-sm"
          >
            Back to Shopping
          </button>
        </div>
      </div>
    </aside>
  )
}
