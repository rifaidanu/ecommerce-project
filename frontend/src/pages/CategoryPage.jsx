import { useMemo } from 'react'
import ProductListing from '../components/ProductListing.jsx'
import { getCategoryBySlug, getCategoryProducts } from '../data/categories.js'
import { products } from '../data/products.js'

// Halaman hasil kategori (pria & wanita campur)
export default function CategoryPage({ slug, onNavigate }) {
  const category = getCategoryBySlug(slug)
  const categoryProducts = useMemo(() => (category ? getCategoryProducts(category, products) : []), [category])

  return (
    <ProductListing
      activePage="category"
      products={categoryProducts}
      breadcrumb={category ? [{ label: category.name }] : null}
      emptyMessage="Belum ada produk di kategori ini."
      onNavigate={onNavigate}
    />
  )
}
