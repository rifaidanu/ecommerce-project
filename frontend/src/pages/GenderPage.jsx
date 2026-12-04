import { useMemo } from 'react'
import ProductListing from '../components/ProductListing.jsx'
import { categories, categorySlug, getCategoryBySlug, getCategoryProducts } from '../data/categories.js'
import { products } from '../data/products.js'

// Halaman Men / Women, opsional dipersempit ke satu kategori (/men/t-shirt)
export default function GenderPage({ gender, categorySlug: activeSlug, onNavigate }) {
  const genderProducts = useMemo(() => products.filter((p) => p.category === gender.value), [gender])
  const category = activeSlug ? getCategoryBySlug(activeSlug) : null
  const listed = useMemo(
    () => (category ? getCategoryProducts(category, genderProducts) : genderProducts),
    [category, genderProducts],
  )

  // Hanya kategori yang punya produk untuk gender ini
  const availableCategories = categories.filter((c) => getCategoryProducts(c, genderProducts).length > 0)

  const basePath = `/${gender.slug}`
  const go = (event, path) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(path)
  }

  // Tanpa kotak: yang aktif tebal + garis bawah, yang lain tipis
  const pill = (active) =>
    `block shrink-0 whitespace-nowrap border-b-2 pb-1 text-[11px] transition md:text-xs ${
      active ? 'border-navy font-semibold text-navy' : 'border-transparent font-light text-navy/70 hover:text-navy'
    }`

  const categoryNav = (
    <nav aria-label={`Kategori ${gender.label}`} className="-mx-6 mt-4 overflow-x-auto px-6 md:mx-0 md:px-0">
      <ul className="flex gap-5 pb-1 md:flex-wrap md:gap-x-6 md:gap-y-2">
        <li>
          <a
            href={basePath}
            onClick={(e) => go(e, basePath)}
            aria-current={!category ? 'page' : undefined}
            className={pill(!category)}
          >
            Semua
          </a>
        </li>
        {availableCategories.map((c) => {
          const path = `${basePath}/${categorySlug(c.name)}`
          const active = category?.name === c.name
          return (
            <li key={c.name}>
              <a
                href={path}
                onClick={(e) => go(e, path)}
                aria-current={active ? 'page' : undefined}
                className={pill(active)}
              >
                {c.name}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )

  return (
    <ProductListing
      activePage={gender.slug}
      products={listed}
      hideGenderFilter
      breadcrumb={
        category
          ? [{ label: gender.label, path: basePath }, { label: category.name }]
          : [{ label: gender.label }]
      }
      intro={categoryNav}
      emptyMessage={
        category
          ? `Belum ada produk ${category.name} untuk ${gender.label}.`
          : `Belum ada produk untuk ${gender.label}.`
      }
      onNavigate={onNavigate}
    />
  )
}
