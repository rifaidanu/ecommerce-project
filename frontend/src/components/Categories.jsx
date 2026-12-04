import { categories, categorySlug } from '../data/categories.js'

export default function Categories({ onNavigate }) {
  return (
    <section className="page-container pt-12">
      <h2 className="font-serif text-3xl md:text-4xl">Explore Category</h2>
      <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-12">
        {categories.map(({ name, image }) => {
          const path = `/category/${categorySlug(name)}`
          return (
            <a
              key={name}
              href={path}
              onClick={(e) => {
                if (!onNavigate) return
                e.preventDefault()
                onNavigate(path)
              }}
              className="group block"
            >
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
          )
        })}
      </div>
    </section>
  )
}
