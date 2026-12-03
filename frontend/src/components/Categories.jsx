const img = (id) => `https://images.unsplash.com/${id}?w=300&q=80&auto=format&fit=crop`

const categories = [
  { name: 'T-Shirt', image: img('photo-1618354691438-25bc04584c23') },
  { name: 'Shirt', image: img('photo-1589310243389-96a5483213a8') },
  { name: 'Polo Shirt', image: img('photo-1586363104862-3a5e2ab60d99') },
  { name: 'Hoodie', image: img('photo-1620799140188-3b2a02fd9a77') },
  { name: 'Sweatshirt', image: img('photo-1578587018452-892bacefd3f2') },
  { name: 'Sweater', image: img('photo-1631541909061-71e349d1f203') },
  { name: 'Jacket', image: img('photo-1551028719-00167b16eac5') },
  { name: 'Blouse', image: img('photo-1608234807905-4466023792f5') },
  { name: 'Crop Top', image: img('photo-1564257631407-4deb1f99d992') },
  { name: 'Knitwear', image: img('photo-1580331451062-99ff652288d7') },
  { name: 'Cardigan', image: img('photo-1610288311735-39b7facbd095') },
  { name: 'Blazer', image: img('photo-1507679799987-c73779587ccf') },
]

export default function Categories() {
  return (
    <section className="page-container pt-12">
      <h2 className="font-serif text-3xl md:text-4xl">Explore Category</h2>
      <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-12">
        {categories.map(({ name, image }) => (
          <a key={name} href="#" className="group block">
            <div className="relative mx-auto aspect-square w-4/5 overflow-hidden lg:w-full bg-neutral-100">
              <img
                src={image}
                alt={name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105 lg:group-hover:blur-xs lg:group-hover:grayscale"
              />
              {/* Laptop: nama muncul di tengah gambar saat hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 hidden items-center justify-center p-2 text-center text-sm font-semibold text-white opacity-0 drop-shadow-md transition-opacity duration-300 group-hover:opacity-100 lg:flex"
              >
                {name}
              </span>
            </div>
            <p className="mt-2 text-center text-xs font-semibold lg:hidden">{name}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
