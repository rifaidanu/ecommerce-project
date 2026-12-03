import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'

const newArrivals = products.filter((p) => p.isNew)

export default function NewArrivals({ onNavigate }) {
  return (
    <section className="page-container pb-24 pt-12">
      <h2 className="font-serif text-3xl md:text-4xl">New Arrivals</h2>
      <div className="mt-6 grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {newArrivals.map((p) => (
          <ProductCard key={p.id} {...p} isNew onOpen={() => onNavigate?.(`/product/${p.id}`)} />
        ))}
      </div>
    </section>
  )
}
