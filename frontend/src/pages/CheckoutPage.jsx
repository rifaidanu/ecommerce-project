import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import {
  BankIcon,
  CashIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CreditCardIcon,
  MapPinIcon,
  TicketIcon,
  TruckIcon,
} from '../components/icons.jsx'
import { formatRupiah } from '../utils/format.js'
import { loadCheckoutItems } from '../utils/checkout.js'

// ---- Data contoh (belum ada backend) ----
const sampleItems = [
  {
    id: 1,
    name: 'Cozy Knit Cardigan',
    variant: 'Navy / M',
    image: 'https://images.unsplash.com/photo-1610288311735-39b7facbd095?w=400&q=80&auto=format&fit=crop',
    price: 165000,
    originalPrice: 250000,
    quantity: 1,
  },
  {
    id: 2,
    name: 'Softline Cropped Jacket',
    variant: 'Maroon / M',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80&auto=format&fit=crop',
    price: 180000,
    originalPrice: 230000,
    quantity: 1,
  },
]

const sampleAddress = {
  name: 'Recipient Name',
  phone: '0812-3456-7890',
  detail: '123 Example Street, RT.01/RW.02, Example Village, Example District, Example City, Example Province, 12345',
}

const FREE_SHIPPING_MIN = 200000
const SERVICE_FEE = 5000
const VOUCHER = { code: 'HEMAT20', amount: 20000 }

const addDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d
}
const fmtDate = (d, withMonth = true) =>
  d.toLocaleDateString('en-GB', withMonth ? { day: 'numeric', month: 'short' } : { day: 'numeric' })
const etaLabel = (from, to) => {
  const a = addDays(from)
  const b = addDays(to)
  return a.getMonth() === b.getMonth() ? `${fmtDate(a, false)}–${fmtDate(b)}` : `${fmtDate(a)} – ${fmtDate(b)}`
}

const shippingOptions = [
  { id: 'reguler', label: 'Regular', courier: 'Regular Courier', eta: etaLabel(3, 5), cost: 15000, freeAbove: FREE_SHIPPING_MIN },
  { id: 'express', label: 'Express', courier: 'Express Courier', eta: etaLabel(1, 2), cost: 25000 },
]

const paymentMethods = [
  { id: 'cod', label: 'Cash on Delivery (COD)', icon: CashIcon },
  { id: 'va', label: 'Transfer Bank – Virtual Account', icon: BankIcon },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCardIcon },
]

// ---- Komponen kecil ----
const card = 'rounded-2xl border border-navy/10 bg-white shadow-xs'

function Radio({ checked }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-5 shrink-0 place-items-center rounded-full border-2 transition ${
        checked ? 'border-navy' : 'border-navy/30'
      }`}
    >
      <span className={`size-2.5 rounded-full bg-navy transition ${checked ? 'scale-100' : 'scale-0'}`} />
    </span>
  )
}

function SummaryRow({ label, value, muted = false, strong = false }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className={muted ? 'text-navy/65' : 'text-navy/80'}>{label}</dt>
      <dd className={`${strong ? 'font-bold' : ''} ${muted ? 'text-navy/65' : 'text-navy'}`}>{value}</dd>
    </div>
  )
}

export default function CheckoutPage({ onNavigate }) {
  const [items] = useState(() => {
    const fromCart = loadCheckoutItems()
    return fromCart.length > 0 ? fromCart : sampleItems
  })
  const [shippingId, setShippingId] = useState('reguler')
  const [paymentId, setPaymentId] = useState('cod')
  const [voucherOn, setVoucherOn] = useState(true)
  const [showItems, setShowItems] = useState(true)
  const [placed, setPlaced] = useState(false)

  const summary = useMemo(() => {
    const count = items.reduce((n, i) => n + i.quantity, 0)
    const originalTotal = items.reduce((n, i) => n + (i.originalPrice ?? i.price) * i.quantity, 0)
    const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0)
    const priceDiscount = originalTotal - subtotal
    const voucher = voucherOn ? Math.min(VOUCHER.amount, subtotal) : 0

    const option = shippingOptions.find((o) => o.id === shippingId)
    const shipping = option.freeAbove && subtotal >= option.freeAbove ? 0 : option.cost

    const total = subtotal - voucher + shipping + SERVICE_FEE
    return { count, originalTotal, subtotal, priceDiscount, voucher, shipping, total }
  }, [items, voucherOn, shippingId])

  const shippingCost = (o) => (o.freeAbove && summary.subtotal >= o.freeAbove ? 0 : o.cost)

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="checkout" onNavigate={onNavigate} />

      <main className="page-container pb-16 pt-24 md:pt-28">
        <h1 className="font-serif text-4xl text-navy md:text-[2.75rem]">Checkout</h1>
        <p className="mt-1 text-sm text-navy/80 md:text-base">Review your order before paying.</p>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ================= Kiri ================= */}
          <div className="space-y-4 lg:col-span-8">
            {/* Alamat */}
            <section aria-label="Shipping address" className={`${card} p-4 md:p-5`}>
              <button type="button" className="flex w-full cursor-pointer items-start gap-3 text-left">
                <MapPinIcon className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 text-sm text-navy">
                    <span className="font-bold">{sampleAddress.name}</span>
                    <span className="text-navy/40">|</span>
                    <span>{sampleAddress.phone}</span>
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-navy/70 md:text-sm">
                    {sampleAddress.detail}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 self-center text-xs font-semibold text-navy">
                  Change
                  <ChevronRightIcon className="size-4" aria-hidden="true" />
                </span>
              </button>
            </section>

            {/* Pengiriman + item */}
            <section aria-label="Shipping and products" className="rounded-2xl bg-[#eaedf5] p-4 md:p-5">
              <div className="flex items-center gap-2 text-sm text-navy">
                <TruckIcon className="size-5" aria-hidden="true" />
                <span className="font-semibold">Your Order</span>
                <span className="text-navy/60">({summary.count} products)</span>
              </div>

              <fieldset className="mt-4">
                <legend className="text-sm font-bold text-navy">Shipping Options</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {shippingOptions.map((o) => {
                    const checked = shippingId === o.id
                    const cost = shippingCost(o)
                    return (
                      <label
                        key={o.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] bg-white p-3.5 transition ${
                          checked ? 'border-navy' : 'border-transparent hover:border-navy/30'
                        }`}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={o.id}
                          checked={checked}
                          onChange={() => setShippingId(o.id)}
                          className="sr-only"
                        />
                        <Radio checked={checked} />
                        <span className="flex-1 text-sm text-navy">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-semibold">Arrives {o.eta}</span>
                            <span className={`font-bold ${cost === 0 ? 'text-emerald-700' : ''}`}>
                              {cost === 0 ? 'FREE' : formatRupiah(cost)}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs text-navy/60">
                            {o.label} oleh {o.courier}
                            {o.freeAbove && cost > 0 && ` · Free over ${formatRupiah(o.freeAbove)}`}
                          </span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              {/* Daftar item */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  showItems ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
                inert={!showItems}
              >
                <ul className="space-y-3 overflow-hidden">
                  {items.map((item) => {
                    const discount =
                      item.originalPrice > item.price ? Math.round((1 - item.price / item.originalPrice) * 100) : 0
                    return (
                      <li key={item.id} className={`${card} flex gap-4 p-3.5 md:p-4`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="aspect-square w-20 shrink-0 rounded-xl bg-neutral-100 object-cover md:w-28"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 text-navy">
                          <div>
                            <p className="truncate text-sm font-semibold md:text-base">{item.name}</p>
                            <p className="mt-1 text-xs text-navy/65 md:text-sm">
                              {item.variant}
                              <span className="mx-2 text-navy/30">·</span>
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm font-bold md:text-base">
                              {formatRupiah(item.price * item.quantity)}
                            </span>
                            {discount > 0 && (
                              <>
                                <span className="text-xs font-light text-navy/50 line-through">
                                  {formatRupiah(item.originalPrice * item.quantity)}
                                </span>
                                <span className="text-xs font-semibold text-red-600">-{discount}%</span>
                              </>
                            )}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowItems((v) => !v)}
                  aria-expanded={showItems}
                  className="flex cursor-pointer items-center gap-1 text-xs font-semibold text-navy underline underline-offset-2"
                >
                  {showItems ? 'Hide items' : `Show ${items.length} items`}
                  <ChevronDownIcon
                    className={`size-4 transition-transform duration-300 ${showItems ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </section>
          </div>

          {/* ================= Kanan ================= */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            {/* Pembayaran */}
            <fieldset className={`${card} p-4 md:p-5`}>
              <legend className="sr-only">Payment Method</legend>
              <p aria-hidden="true" className="font-serif text-lg font-bold text-navy">
                Payment Method
              </p>
              <div className="mt-2 divide-y divide-navy/10">
                {paymentMethods.map((m) => {
                  const checked = paymentId === m.id
                  const Icon = m.icon
                  return (
                    <label key={m.id} className="flex cursor-pointer items-center gap-3 py-3 text-sm text-navy">
                      <input
                        type="radio"
                        name="payment"
                        value={m.id}
                        checked={checked}
                        onChange={() => setPaymentId(m.id)}
                        className="sr-only"
                      />
                      <Icon className="size-5 shrink-0 text-navy/80" aria-hidden="true" />
                      <span className={`flex-1 ${checked ? 'font-semibold' : ''}`}>{m.label}</span>
                      <Radio checked={checked} />
                    </label>
                  )
                })}
              </div>
            </fieldset>

            {/* Voucher */}
            <div className={`${card} flex items-center gap-3 p-4 text-sm text-navy md:px-5`}>
              <TicketIcon className="size-5 shrink-0" aria-hidden="true" />
              {voucherOn ? (
                <>
                  <span className="flex-1">
                    <span className="block font-semibold">{formatRupiah(VOUCHER.amount)} off</span>
                    <span className="block text-xs text-navy/60">Voucher {VOUCHER.code} applied</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setVoucherOn(false)}
                    className="cursor-pointer text-xs font-semibold underline underline-offset-2"
                  >
                    Remove
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setVoucherOn(true)}
                  className="flex flex-1 cursor-pointer items-center justify-between font-semibold"
                >
                  Apply voucher
                  <ChevronRightIcon className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Ringkasan */}
            <div className="rounded-2xl border border-navy/35 bg-[#eaedf5] p-5 md:p-6">
              <h2 className="font-serif text-xl font-bold text-navy">Order Summary</h2>

              <dl className="mt-4 space-y-2 text-xs sm:text-sm">
                <SummaryRow
                  label={`Subtotal (${summary.count} products)`}
                  value={formatRupiah(summary.originalTotal)}
                  strong
                />
              </dl>

              <div className="my-4 border-t border-navy/15" />
              <p className="text-xs font-semibold text-navy sm:text-sm">Total Savings</p>
              <dl className="mt-2 space-y-1.5 text-xs sm:text-sm">
                <SummaryRow label="Discount from original price" value={`- ${formatRupiah(summary.priceDiscount)}`} muted />
                {summary.voucher > 0 && (
                  <SummaryRow label={`Voucher ${VOUCHER.code}`} value={`- ${formatRupiah(summary.voucher)}`} muted />
                )}
              </dl>

              <div className="my-4 border-t border-navy/15" />
              <dl className="space-y-2 text-xs sm:text-sm">
                <SummaryRow
                  label="Shipping"
                  value={summary.shipping === 0 ? 'FREE' : formatRupiah(summary.shipping)}
                />
                <SummaryRow label="Service fee" value={formatRupiah(SERVICE_FEE)} />
              </dl>

              <div className="my-4 border-t border-navy/20" />
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-lg font-bold text-navy sm:text-xl">
                  Total <span className="font-sans text-xs font-normal text-navy/60">(incl. VAT)</span>
                </span>
                <span className="font-serif text-lg font-bold text-navy sm:text-xl">{formatRupiah(summary.total)}</span>
              </div>

              {placed ? (
                <div role="status" className="mt-5 rounded-xl bg-white p-4 text-center text-sm text-navy">
                  <p className="font-semibold">Order placed successfully!</p>
                  <p className="mt-1 text-xs text-navy/65">This is only a simulation; no real payment was made.</p>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('/')}
                    className="mt-3 cursor-pointer text-xs font-semibold underline underline-offset-2"
                  >
                    Back to home
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaced(true)}
                  disabled={items.length === 0}
                  className="mt-5 w-full cursor-pointer rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Place Order
                </button>
              )}

              <p className="mt-3 text-center text-[11px] leading-relaxed text-navy/60">
                By placing an order, you agree to our terms &amp; conditions and privacy policy.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
