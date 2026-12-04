const img = (id) => `https://images.unsplash.com/${id}?w=300&q=80&auto=format&fit=crop`

export const categories = [
  { name: 'T-Shirt', image: img('photo-1618354691438-25bc04584c23') },
  { name: 'Shirt', image: img('photo-1589310243389-96a5483213a8') },
  { name: 'Polo Shirt', image: img('photo-1586363104862-3a5e2ab60d99') },
  { name: 'Hoodie', image: img('photo-1620799140188-3b2a02fd9a77') },
  { name: 'Sweatshirt', image: img('photo-1578587018452-892bacefd3f2') },
  { name: 'Sweater', image: img('photo-1631541909061-71e349d1f203') },
  { name: 'Jacket', image: img('photo-1551028719-00167b16eac5') },
  { name: 'Blouse', image: img('photo-1608234807905-4466023792f5') },
  { name: 'Crop Top', image: img('photo-1564257631407-4deb1f99d992') },
  // Knitwear = gabungan produk rajut
  { name: 'Knitwear', image: img('photo-1580331451062-99ff652288d7'), types: ['Sweater', 'Cardigan'] },
  { name: 'Cardigan', image: img('photo-1610288311735-39b7facbd095') },
  { name: 'Blazer', image: img('photo-1507679799987-c73779587ccf') },
]

// "Polo Shirt" -> "polo-shirt"
export const categorySlug = (name) => name.toLowerCase().replace(/\s+/g, '-')

export const getCategoryBySlug = (slug) => categories.find((c) => categorySlug(c.name) === slug)

// Produk dalam sebuah kategori (pria & wanita campur)
export const getCategoryProducts = (category, products) => {
  const types = category.types ?? [category.name]
  return products.filter((p) => types.includes(p.type))
}

// Bagian toko per gender: slug URL -> nilai `category` di data produk
export const genders = [
  { slug: 'men', value: 'Pria', label: 'Men' },
  { slug: 'women', value: 'Wanita', label: 'Women' },
]

export const getGenderBySlug = (slug) => genders.find((g) => g.slug === slug)
export const getGenderByValue = (value) => genders.find((g) => g.value === value)
