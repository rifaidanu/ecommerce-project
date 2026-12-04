import { useEffect, useId, useRef, useState } from 'react'
import { SortIcon } from './icons.jsx'
import { sortOptions } from '../utils/productFilters.js'

// Tombol "Urutkan Berdasarkan" + dropdown pilihan tepat di bawahnya
export default function SortDropdown({ value, onChange, buttonClass }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const listId = useId()

  // Tutup saat klik di luar atau tekan Esc
  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !rootRef.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = sortOptions.find((o) => o.value === value)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className={buttonClass}
      >
        <SortIcon className="size-3.5" aria-hidden="true" />
        Urutkan<span className="hidden sm:inline"> Berdasarkan</span>
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-label="Urutkan berdasarkan"
        className={`absolute right-0 top-full z-10 mt-2 w-52 origin-top-right bg-white py-1 text-sm text-navy shadow-lg ring-1 ring-navy/10 transition duration-150 ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        {sortOptions.map((opt) => {
          const selected = opt.value === current?.value
          return (
            <li key={opt.value} role="option" aria-selected={selected}>
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  onChange(opt.value)
                  setOpen(false)
                }}
                className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left transition hover:bg-navy/5 ${
                  selected ? 'font-semibold' : ''
                }`}
              >
                {opt.label}
                {selected && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
