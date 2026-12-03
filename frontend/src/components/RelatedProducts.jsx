import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'

const LIMIT = 12 // 4 kolom x 3 baris

// Produk lain selain yang sedang dibuka: gender yang sama didahulukan,
// lalu diselang-seling jenisnya supaya daftar lebih beragam.
const getRelated = (current) => {
  const others = products.filter((p) => p.id !== current.id)
  const sameGender = others.filter((p) => p.category === current.category)
  const otherGender = others.filter((p) => p.category !== current.category)

  const diversify = (list) => {
    const seen = new Set()
    const first = []
    const rest = []
    for (const p of list) {
      if (seen.has(p.type)) rest.push(p)
      else {
        seen.add(p.type)
        first.push(p)
      }
    }
    return [...first, ...rest]
  }

  return [...diversify(sameGender), ...diversify(otherGender)].slice(0, LIMIT)
}

export default function RelatedProducts({ product, onNavigate }) {
  const related = getRelated(product)
  if (related.length === 0) return null

  return (
    <section className="mt-20">
      <h2 className="font-serif text-3xl md:text-4xl">Anda Mungkin Juga Suka</h2>
      <div className="mt-6 grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {related.map((p) => (
          <ProductCard key={p.id} {...p} onOpen={() => onNavigate?.(`/product/${p.id}`)} />
        ))}
      </div>
    </section>
  )
}
