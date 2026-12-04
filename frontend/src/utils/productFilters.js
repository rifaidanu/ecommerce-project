// Urutkan & filter daftar produk (dipakai di halaman kategori)

export const sortOptions = [
  { value: 'relevan', label: 'Paling Relevan' },
  { value: 'terbaru', label: 'Terbaru' },
  { value: 'terlaris', label: 'Terlaris' },
  { value: 'rating', label: 'Rating Tertinggi' },
  { value: 'termurah', label: 'Harga Terendah' },
  { value: 'termahal', label: 'Harga Tertinggi' },
  { value: 'diskon', label: 'Diskon Terbesar' },
]

const discountOf = (p) => (p.originalPrice > p.price ? 1 - p.price / p.originalPrice : 0)

export const sortProducts = (list, sortBy) => {
  const copy = [...list]
  switch (sortBy) {
    case 'terbaru':
      return copy.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
    case 'terlaris':
      return copy.sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))
    case 'rating':
      return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.reviews ?? 0) - (a.reviews ?? 0))
    case 'termurah':
      return copy.sort((a, b) => a.price - b.price)
    case 'termahal':
      return copy.sort((a, b) => b.price - a.price)
    case 'diskon':
      return copy.sort((a, b) => discountOf(b) - discountOf(a))
    default:
      return copy
  }
}

export const emptyFilters = {
  genders: [],
  sizes: [],
  colors: [],
  priceMin: '',
  priceMax: '',
  minRating: 0,
  onSale: false,
  isNew: false,
  inStock: false,
}

export const genderOptions = [
  { value: 'Pria', label: 'Pria' },
  { value: 'Wanita', label: 'Wanita' },
]

export const ratingOptions = [
  { value: 0, label: 'Semua' },
  { value: 4, label: '4 ke atas' },
  { value: 4.5, label: '4.5 ke atas' },
]

export const pricePresets = [
  { label: '< Rp 150rb', min: '', max: 150000 },
  { label: 'Rp 150–300rb', min: 150000, max: 300000 },
  { label: '> Rp 300rb', min: 300000, max: '' },
]

export const productColors = (p) => [...new Set((p.gallery ?? []).map((g) => g.color).filter(Boolean))]

export const applyFilters = (list, f) =>
  list.filter((p) => {
    if (f.genders.length && !f.genders.includes(p.category)) return false
    if (f.sizes.length && !f.sizes.some((s) => (p.stock?.[s] ?? 0) > 0)) return false
    if (f.colors.length && !productColors(p).some((c) => f.colors.includes(c))) return false
    if (f.priceMin !== '' && p.price < Number(f.priceMin)) return false
    if (f.priceMax !== '' && p.price > Number(f.priceMax)) return false
    if (f.minRating && (p.rating ?? 0) < f.minRating) return false
    if (f.onSale && !(p.originalPrice > p.price)) return false
    if (f.isNew && !p.isNew) return false
    if (f.inStock && !Object.values(p.stock ?? {}).some((v) => v > 0)) return false
    return true
  })

// Daftar filter aktif sebagai chip: [{ key, label, remove(filters) => filters }]
export const activeFilterChips = (f) => {
  const chips = []
  const without = (key, value) => (prev) => ({ ...prev, [key]: prev[key].filter((v) => v !== value) })

  f.genders.forEach((g) => chips.push({ key: `g-${g}`, label: g, remove: without('genders', g) }))
  f.sizes.forEach((s) => chips.push({ key: `s-${s}`, label: `Ukuran ${s}`, remove: without('sizes', s) }))
  f.colors.forEach((c) => chips.push({ key: `c-${c}`, label: c, remove: without('colors', c) }))

  if (f.priceMin !== '' || f.priceMax !== '') {
    const fmt = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`
    const label =
      f.priceMin !== '' && f.priceMax !== ''
        ? `${fmt(f.priceMin)} – ${fmt(f.priceMax)}`
        : f.priceMin !== ''
          ? `≥ ${fmt(f.priceMin)}`
          : `≤ ${fmt(f.priceMax)}`
    chips.push({ key: 'price', label, remove: (prev) => ({ ...prev, priceMin: '', priceMax: '' }) })
  }
  if (f.minRating) {
    chips.push({ key: 'rating', label: `★ ${f.minRating}+`, remove: (prev) => ({ ...prev, minRating: 0 }) })
  }
  if (f.onSale) chips.push({ key: 'sale', label: 'Diskon', remove: (prev) => ({ ...prev, onSale: false }) })
  if (f.isNew) chips.push({ key: 'new', label: 'Produk Baru', remove: (prev) => ({ ...prev, isNew: false }) })
  if (f.inStock) {
    chips.push({ key: 'stock', label: 'Stok Tersedia', remove: (prev) => ({ ...prev, inStock: false }) })
  }
  return chips
}
