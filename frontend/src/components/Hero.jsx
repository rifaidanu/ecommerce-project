export default function Hero() {
  return (
    <section className="relative h-125 overflow-hidden md:h-150">
      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80&auto=format&fit=crop"
        alt="Woman carrying white and black shopping bags"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="page-container relative flex h-full flex-col justify-end pb-9">
        <h1 className="font-serif text-4xl text-white md:text-[2.6rem]">OUR PRODUCT</h1>
        <p className="mt-1 text-lg text-white md:text-xl">find your product here</p>
      </div>
    </section>
  )
}
