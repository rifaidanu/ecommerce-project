import { useCallback, useMemo, useState } from 'react'
import Navbar from './Navbar.jsx'
import ProductCard from './ProductCard.jsx'
import Breadcrumb from './Breadcrumb.jsx'
import SortDropdown from './SortDropdown.jsx'
import FilterDrawer from './FilterDrawer.jsx'
import { FilterIcon } from './icons.jsx'
import { activeFilterChips, applyFilters, emptyFilters, sortProducts } from '../utils/productFilters.js'

const toolbarBtn =
  'flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-2 py-1 text-[11px] font-semibold text-white transition hover:text-white/70 md:text-xs'

// Halaman daftar produk dengan urutkan & filter (dipakai halaman kategori dan pencarian).
// products: daftar dasar · breadcrumb: item Breadcrumb · emptyMessage: teks saat daftar dasar kosong
// intro: konten opsional di antara breadcrumb dan daftar (misal deretan kategori)
// hideGenderFilter: sembunyikan filter Gender (halaman Men/Women)
// resetKey: kalau berubah, urutan & filter dikembalikan ke awal (misal pindah kategori)
export default function ProductListing({
  products: baseProducts,
  breadcrumb,
  intro,
  emptyMessage,
  activePage,
  hideGenderFilter = false,
  resetKey,
  onNavigate,
}) {

  const [sortBy, setSortBy] = useState('relevan')
  const [filters, setFilters] = useState(emptyFilters)
  // Filter yang sedang diatur di sidebar, baru dipakai saat "Tampilkan" ditekan
  const [draft, setDraft] = useState(emptyFilters)
  const [filterOpen, setFilterOpen] = useState(false)

  // Reset urutan & filter saat resetKey berubah (pola "sesuaikan state saat prop berubah")
  const [prevResetKey, setPrevResetKey] = useState(resetKey)
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey)
    setSortBy('relevan')
    setFilters(emptyFilters)
    setDraft(emptyFilters)
  }

  const results = useMemo(
    () => sortProducts(applyFilters(baseProducts, filters), sortBy),
    [baseProducts, filters, sortBy],
  )
  const chips = activeFilterChips(filters)

  const openFilter = () => {
    setDraft(filters)
    setFilterOpen(true)
  }
  const closeFilter = useCallback(() => setFilterOpen(false), [])
  const applyDraft = () => {
    setFilters(draft)
    setFilterOpen(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage={activePage} onNavigate={onNavigate}>
        <div className="flex items-center justify-between gap-3">
          <p className="whitespace-nowrap text-xs text-white md:text-sm">
            Hasil: <span className="font-semibold">{results.length}</span> produk
          </p>

          <div className="-mr-2 flex gap-1">
            <SortDropdown value={sortBy} onChange={setSortBy} buttonClass={toolbarBtn} />
            <button type="button" onClick={openFilter} className={toolbarBtn}>
              <FilterIcon className="size-3.5" aria-hidden="true" />
              Filter
              {chips.length > 0 && (
                <span className="grid size-4 place-items-center rounded-full bg-white text-[10px] text-navy">
                  {chips.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </Navbar>

      {/* pt lebih besar: navbar + baris hasil */}
      <main className="page-container pb-16 pt-32">
        {breadcrumb && <Breadcrumb onNavigate={onNavigate} items={breadcrumb} />}
        {intro}

        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setFilters(chip.remove)}
                aria-label={`Hapus filter ${chip.label}`}
                className="flex cursor-pointer items-center gap-1.5 border border-navy/30 bg-white px-2.5 py-1 text-xs text-navy transition hover:border-navy"
              >
                {chip.label}
                <span aria-hidden="true" className="text-navy/60">
                  ×
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFilters(emptyFilters)}
              className="cursor-pointer px-1 text-xs font-semibold text-navy underline underline-offset-2 hover:text-navy/70"
            >
              Hapus semua
            </button>
          </div>
        )}

        {results.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} {...p} onOpen={() => onNavigate?.(`/product/${p.id}`)} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center">
            <p className="font-serif text-xl text-navy">Produk tidak ditemukan</p>
            {chips.length > 0 ? (
              <button
                type="button"
                onClick={() => setFilters(emptyFilters)}
                className="mt-4 cursor-pointer bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy/90"
              >
                Hapus semua filter
              </button>
            ) : (
              <p className="mt-1 text-sm text-navy/70">{emptyMessage}</p>
            )}
          </div>
        )}
      </main>

      <FilterDrawer
        open={filterOpen}
        onClose={closeFilter}
        products={baseProducts}
        draft={draft}
        onDraftChange={setDraft}
        onApply={applyDraft}
        hideGender={hideGenderFilter}
      />
    </div>
  )
}
