import Drawer from './Drawer.jsx'
import { colorHex } from '../data/products.js'
import {
  applyFilters,
  emptyFilters,
  genderOptions,
  pricePresets,
  productColors,
  ratingOptions,
} from '../utils/productFilters.js'

const SIZES = ['S', 'M', 'L', 'XL']

const chipBtn = (active) =>
  `cursor-pointer border-[1.5px] px-3 py-1.5 text-xs font-semibold transition md:text-sm ${
    active ? 'border-navy bg-navy text-white' : 'border-navy/40 text-navy hover:border-navy'
  }`

function Group({ title, children }) {
  return (
    <fieldset className="border-b border-navy/10 py-5 first:pt-0">
      <legend className="float-left mb-3 w-full text-sm font-semibold text-navy">{title}</legend>
      <div className="clear-left">{children}</div>
    </fieldset>
  )
}

const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

// `draft` = filter yang sedang diatur di sidebar; baru dipakai saat "Tampilkan" ditekan
// hideGender: sembunyikan grup Gender (misalnya di halaman Men/Women)
export default function FilterDrawer({ open, onClose, products, draft, onDraftChange, onApply, hideGender = false }) {
  const set = (patch) => onDraftChange({ ...draft, ...patch })
  const resultCount = applyFilters(products, draft).length
  const colors = [...new Set(products.flatMap(productColors))]

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Filter"
      widthClass="md:w-1/2 lg:w-2/5"
      footer={
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onDraftChange(emptyFilters)}
            className="h-12 cursor-pointer border-[1.5px] border-navy px-5 text-sm font-semibold text-navy transition hover:bg-navy/10"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onApply}
            disabled={resultCount === 0}
            className="h-12 flex-1 cursor-pointer bg-navy px-5 text-sm font-semibold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:bg-navy/40"
          >
            {resultCount === 0 ? 'Tidak ada produk' : `Tampilkan ${resultCount} Produk`}
          </button>
        </div>
      }
    >
      {!hideGender && (
        <Group title="Gender">
          <div className="flex flex-wrap gap-2">
            {genderOptions.map((g) => {
              const active = draft.genders.includes(g.value)
              return (
                <button
                  key={g.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => set({ genders: toggle(draft.genders, g.value) })}
                  className={chipBtn(active)}
                >
                  {g.label}
                </button>
              )
            })}
          </div>
        </Group>
      )}

      <Group title="Ukuran">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const active = draft.sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => set({ sizes: toggle(draft.sizes, size) })}
                className={`${chipBtn(active)} min-w-11`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </Group>

      {colors.length > 0 && (
        <Group title="Warna">
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => {
              const active = draft.colors.includes(color)
              return (
                <button
                  key={color}
                  type="button"
                  aria-pressed={active}
                  aria-label={color}
                  title={color}
                  onClick={() => set({ colors: toggle(draft.colors, color) })}
                  style={{ backgroundColor: colorHex[color] ?? '#ccc' }}
                  className={`size-8 cursor-pointer rounded-full border border-navy/15 ring-offset-2 ring-offset-cream transition ${
                    active ? 'ring-2 ring-navy' : 'hover:scale-110'
                  }`}
                />
              )
            })}
          </div>
          {draft.colors.length > 0 && (
            <p className="mt-2 text-xs text-navy/70">{draft.colors.join(', ')}</p>
          )}
        </Group>
      )}

      <Group title="Harga">
        <div className="flex items-center gap-2">
          {[
            ['priceMin', 'Minimum'],
            ['priceMax', 'Maksimum'],
          ].map(([key, label], i) => (
            <div key={key} className="contents">
              {i === 1 && <span className="text-navy/50">–</span>}
              <label className="flex flex-1 items-center border-[1.5px] border-navy/30 bg-white focus-within:border-navy">
                <span className="pl-3 text-xs text-navy/60">Rp</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  step="1000"
                  placeholder={label}
                  aria-label={`Harga ${label.toLowerCase()}`}
                  value={draft[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                  className="w-full bg-transparent px-2 py-2 text-sm text-navy focus:outline-none"
                />
              </label>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {pricePresets.map((preset) => {
            const active = String(draft.priceMin) === String(preset.min) && String(draft.priceMax) === String(preset.max)
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  set(active ? { priceMin: '', priceMax: '' } : { priceMin: preset.min, priceMax: preset.max })
                }
                className={chipBtn(active)}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Rating">
        <div className="flex flex-wrap gap-2">
          {ratingOptions.map((opt) => {
            const active = draft.minRating === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => set({ minRating: opt.value })}
                className={chipBtn(active)}
              >
                {opt.value ? `★ ${opt.label}` : opt.label}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Lainnya">
        <div className="space-y-3">
          {[
            ['onSale', 'Sedang diskon'],
            ['isNew', 'Produk baru'],
            ['inStock', 'Stok tersedia'],
          ].map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center gap-3 text-sm text-navy">
              <input
                type="checkbox"
                checked={draft[key]}
                onChange={(e) => set({ [key]: e.target.checked })}
                className="size-4 cursor-pointer accent-navy"
              />
              {label}
            </label>
          ))}
        </div>
      </Group>
    </Drawer>
  )
}
