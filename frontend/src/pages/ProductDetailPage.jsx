import Navbar from '../components/Navbar.jsx'

export default function ProductDetailPage({ productId, onNavigate }) {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="product" onNavigate={onNavigate} />

      {/* Konten detail produk menyusul */}
      <main className="page-container pb-16 pt-24 md:pt-28" data-product-id={productId} />
    </div>
  )
}
