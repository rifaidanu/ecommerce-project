import { useMemo } from 'react'
import ProductListing from '../components/ProductListing.jsx'
import { products } from '../data/products.js'
import { searchProducts } from '../utils/searchProducts.js'

// Halaman hasil pencarian: tampilan sama dengan halaman kategori
export default function SearchPage({ query, onNavigate }) {
  const results = useMemo(() => searchProducts(products, query), [query])

  return (
    <ProductListing
      activePage="search"
      products={results}
      breadcrumb={[{ label: query ? `Search: "${query}"` : 'Search' }]}
      emptyMessage={
        query
          ? `No products match "${query}". Try another keyword.`
          : 'Type a product name in the search box.'
      }
      onNavigate={onNavigate}
    />
  )
}
