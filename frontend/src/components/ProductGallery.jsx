import { ChevronLeftIcon, ChevronRightIcon, HeartIcon } from './icons.jsx'

const THUMB_COUNT = 4

const roundBtn =
  'grid size-9 cursor-pointer place-items-center rounded-full bg-white/90 text-navy shadow-sm transition hover:scale-110 md:size-10'

// Dikendalikan dari luar: `active` = index foto besar, `onActiveChange(i)` saat berganti
export default function ProductGallery({ images, name, isNew, active, onActiveChange }) {
  const n = images.length
  const go = (step) => onActiveChange((active + step + n) % n)

  // Thumbnail = foto-foto setelah foto aktif, berputar (foto aktif tidak ikut tampil).
  // Contoh 5 foto, aktif 0 -> [1,2,3,4]; aktif 1 -> [2,3,4,0]
  const thumbs = Array.from({ length: Math.min(THUMB_COUNT, n - 1) }, (_, k) => (active + 1 + k) % n)

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${name} – foto ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              i === active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {isNew && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 font-serif text-sm text-navy md:left-4 md:top-4">
            NEW
          </span>
        )}
        <button
          type="button"
          aria-label={`Tambah ${name} ke wishlist`}
          className={`${roundBtn} absolute right-3 top-3 md:right-4 md:top-4`}
        >
          <HeartIcon className="size-5" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto sebelumnya"
              onClick={() => go(-1)}
              className={`${roundBtn} absolute left-3 top-1/2 -translate-y-1/2 md:left-4`}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Foto berikutnya"
              onClick={() => go(1)}
              className={`${roundBtn} absolute right-3 top-1/2 -translate-y-1/2 md:right-4`}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
      </div>

      {thumbs.length > 0 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {thumbs.map((i) => (
            <button
              key={images[i]}
              type="button"
              onClick={() => onActiveChange(i)}
              aria-label={`Lihat foto ${i + 1}`}
              className="aspect-square cursor-pointer overflow-hidden rounded-lg bg-neutral-100 transition hover:opacity-80"
            >
              <img src={images[i]} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
