import { useMemo } from 'react'
import ProductListing from '../components/ProductListing.jsx'
import CategoryTabs from '../components/CategoryTabs.jsx'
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
  const tabs = [
    { key: 'all', label: 'Semua', path: basePath, active: !category },
    ...availableCategories.map((c) => ({
      key: c.name,
      label: c.name,
      path: `${basePath}/${categorySlug(c.name)}`,
      active: category?.name === c.name,
    })),
  ]

  return (
    <ProductListing
      activePage={gender.slug}
      products={listed}
      hideGenderFilter
      resetKey={activeSlug ?? 'all'}
      breadcrumb={
        category
          ? [{ label: gender.label, path: basePath }, { label: category.name }]
          : [{ label: gender.label }]
      }
      intro={<CategoryTabs items={tabs} label={`Kategori ${gender.label}`} onNavigate={onNavigate} />}
      emptyMessage={
        category
          ? `Belum ada produk ${category.name} untuk ${gender.label}.`
          : `Belum ada produk untuk ${gender.label}.`
      }
      onNavigate={onNavigate}
    />
  )
}
