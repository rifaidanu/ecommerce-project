import { useState } from 'react'
import Drawer from './Drawer.jsx'
import { fitOptions, recommendSize } from '../data/productInfo.js'

const fields = [
  { name: 'height', label: 'Tinggi Badan', unit: 'cm', min: 100, max: 220, required: true },
  { name: 'weight', label: 'Berat Badan', unit: 'kg', min: 30, max: 200, required: true },
  { name: 'chest', label: 'Lingkar Dada', unit: 'cm', min: 60, max: 160 },
  { name: 'waist', label: 'Lingkar Pinggang', unit: 'cm', min: 50, max: 150 },
]

const emptyForm = { height: '', weight: '', chest: '', waist: '', fit: 'regular' }

export default function SizeRecommendationDrawer({ open, onClose, product, onSelectSize }) {
  const [form, setForm] = useState(emptyForm)
  const [result, setResult] = useState(null)

  const update = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    setResult(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setResult(
      recommendSize(product, {
        height: Number(form.height),
        weight: Number(form.weight),
        chest: Number(form.chest) || null,
        waist: Number(form.waist) || null,
        fit: form.fit,
      }),
    )
  }

  const stock = result ? product.stock?.[result.size] : undefined
  const soldOut = stock === 0

  return (
    <Drawer open={open} onClose={onClose} title="Rekomendasi Ukuran" subtitle={product.name}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.name} className="block">
              <span className="text-sm font-semibold text-navy">
                {f.label}
                {!f.required && <span className="font-normal text-navy/60"> (opsional)</span>}
              </span>
              <span className="mt-1.5 flex border-[1.5px] border-navy/30 bg-white focus-within:border-navy">
                <input
                  type="number"
                  inputMode="decimal"
                  name={f.name}
                  min={f.min}
                  max={f.max}
                  step="0.1"
                  required={f.required}
                  value={form[f.name]}
                  onChange={(e) => update(f.name, e.target.value)}
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-navy focus:outline-none"
                />
                <span className="grid place-items-center px-3 text-xs text-navy/60">{f.unit}</span>
              </span>
            </label>
          ))}
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">Preferensi Fit</legend>
          <div className="mt-1.5 grid grid-cols-3">
            {fitOptions.map((opt) => {
              const checked = form.fit === opt.value
              return (
                <label
                  key={opt.value}
                  className={`cursor-pointer border-[1.5px] border-navy px-2 py-2.5 text-center text-sm font-semibold transition not-first:-ml-[1.5px] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy ${
                    checked ? 'bg-navy text-white' : 'text-navy hover:bg-navy/10'
                  }`}
                >
                  <input
                    type="radio"
                    name="fit"
                    value={opt.value}
                    checked={checked}
                    onChange={() => update('fit', opt.value)}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              )
            })}
          </div>
        </fieldset>

        <button
          type="submit"
          className="h-12 w-full cursor-pointer bg-navy text-sm font-semibold text-white transition hover:bg-navy/90 md:text-base"
        >
          Lihat Rekomendasi
        </button>
      </form>

      {result && (
        <div aria-live="polite" className="mt-6 bg-[#e3e5f3] px-5 py-5">
          <p className="text-sm text-navy/80">Ukuran yang kami rekomendasikan:</p>
          <p className="mt-1 font-serif text-5xl text-navy">{result.size}</p>

          {result.tooSmall && (
            <p className="mt-2 text-xs text-red-600">
              Ukuran terbesar produk ini mungkin masih terasa sempit untukmu.
            </p>
          )}
          {result.estimated && (
            <p className="mt-2 text-xs text-navy/70">
              Lingkar dada/pinggang diperkirakan dari tinggi dan berat badan. Isi keduanya untuk hasil lebih
              akurat.
            </p>
          )}

          {soldOut ? (
            <p className="mt-4 text-sm font-semibold text-red-600">Stok ukuran {result.size} sedang habis.</p>
          ) : (
            <button
              type="button"
              onClick={() => onSelectSize(result.size)}
              className="mt-4 h-11 w-full cursor-pointer border-[1.5px] border-navy text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              Pilih Ukuran {result.size}
            </button>
          )}
        </div>
      )}
    </Drawer>
  )
}
