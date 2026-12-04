import { useCallback, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ProductGallery from '../components/ProductGallery.jsx'
import ProductInfo from '../components/ProductInfo.jsx'
import ColorPicker from '../components/ColorPicker.jsx'
import SizePicker from '../components/SizePicker.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import ProductDetails from '../components/ProductDetails.jsx'
import RelatedProducts from '../components/RelatedProducts.jsx'
import SizeGuideDrawer from '../components/SizeGuideDrawer.jsx'
import SizeRecommendationDrawer from '../components/SizeRecommendationDrawer.jsx'
import { CartIcon, HangerIcon, RulerIcon } from '../components/icons.jsx'
import { colorHex, getProductById } from '../data/products.js'
import { categorySlug, getCategoryBySlug, getGenderByValue } from '../data/categories.js'

const textLink =
  'flex cursor-pointer items-center gap-1.5 text-xs text-navy/70 underline-offset-2 transition hover:text-navy hover:underline'

export default function ProductDetailPage({ productId, onNavigate }) {
  const product = getProductById(productId)

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="product" onNavigate={onNavigate} />

      <main className="page-container pb-16 pt-20">
        {product ? (
          <ProductDetail key={product.id} product={product} onNavigate={onNavigate} />
        ) : (
          <p className="text-sm text-navy/70">Produk tidak ditemukan.</p>
        )}
      </main>
    </div>
  )
}

function ProductDetail({ product, onNavigate }) {
  // gallery: [{ src, color }] — color null untuk foto yang tidak mewakili satu warna
  const gallery = product.gallery ?? product.images.map((src) => ({ src, color: null }))
  const colors = [...new Set(gallery.map((g) => g.color).filter(Boolean))]
  const gender = getGenderByValue(product.category)

  const [activeImage, setActiveImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(gallery[0]?.color ?? colors[0])
  // Default: ukuran pertama yang masih ada stoknya
  const [selectedSize, setSelectedSize] = useState(
    () => Object.keys(product.stock ?? {}).find((size) => product.stock[size] > 0) ?? null,
  )

  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const closeSizeGuide = useCallback(() => setSizeGuideOpen(false), [])
  const [recommendOpen, setRecommendOpen] = useState(false)
  const closeRecommend = useCallback(() => setRecommendOpen(false), [])
  const [quantity, setQuantity] = useState(1)
  const maxQuantity = selectedSize ? product.stock[selectedSize] : undefined

  // Ganti ukuran -> jumlah tidak boleh melebihi stok ukuran baru
  const selectSize = (size) => {
    setSelectedSize(size)
    setQuantity((q) => Math.min(q, product.stock[size]))
  }

  // Ganti foto -> warna ikut menyesuaikan (kalau foto itu punya warna)
  const changeImage = (i) => {
    setActiveImage(i)
    if (gallery[i].color) setSelectedColor(gallery[i].color)
  }

  // Pilih warna -> tampilkan foto pertama dengan warna itu
  const selectColor = (color) => {
    setSelectedColor(color)
    const i = gallery.findIndex((g) => g.color === color)
    if (i !== -1) setActiveImage(i)
  }

  return (
    <>
      <Breadcrumb
        onNavigate={onNavigate}
        items={[
          { label: gender?.label ?? product.category, path: gender && `/${gender.slug}` },
          {
            label: product.type,
            path: gender && getCategoryBySlug(categorySlug(product.type)) && `/${gender.slug}/${categorySlug(product.type)}`,
          },
          { label: product.name },
        ]}
      />

      {/*
        HP/tablet: foto -> info & tombol beli -> informasi produk
        Laptop   : kiri = foto + informasi produk, kanan = info & tombol beli
      */}
      <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-10">
        <ProductGallery
          images={gallery.map((g) => g.src)}
          name={product.name}
          isNew={product.isNew}
          active={activeImage}
          onActiveChange={changeImage}
        />

        <section className="lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <ProductInfo
            name={product.name}
            price={product.price}
            originalPrice={product.originalPrice}
            rating={product.rating}
            reviews={product.reviews}
            sold={product.sold}
          />

          {colors.length > 0 && (
            <div className="mt-8">
              <ColorPicker
                colors={colors}
                selected={selectedColor}
                onSelect={selectColor}
                colorHex={colorHex}
              />
            </div>
          )}

          {product.stock && (
            <div className="mt-6">
              <SizePicker stock={product.stock} selected={selectedSize} onSelect={selectSize} />

              {/* Link belum mengarah ke mana pun */}
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                <button type="button" onClick={() => setSizeGuideOpen(true)} className={textLink}>
                  <RulerIcon className="size-4" aria-hidden="true" />
                  Panduan Ukuran
                </button>
                <button type="button" onClick={() => setRecommendOpen(true)} className={textLink}>
                  <HangerIcon className="size-4" aria-hidden="true" />
                  Rekomendasi Ukuran
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-3">
            <QuantityStepper value={quantity} max={maxQuantity} onChange={setQuantity} />
            <button
              type="button"
              disabled={!selectedSize}
              className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-3 bg-navy px-6 text-sm font-semibold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:bg-navy/40 md:text-base"
            >
              <CartIcon className="size-5" aria-hidden="true" />
              Tambah ke Keranjang
            </button>
          </div>
        </section>

        <div className="lg:col-start-1">
          <ProductDetails product={product} />
        </div>
      </div>

      <RelatedProducts product={product} onNavigate={onNavigate} />

      <SizeGuideDrawer open={sizeGuideOpen} onClose={closeSizeGuide} product={product} />
      <SizeRecommendationDrawer
        open={recommendOpen}
        onClose={closeRecommend}
        product={product}
        onSelectSize={(size) => {
          selectSize(size)
          closeRecommend()
        }}
      />
    </>
  )
}
