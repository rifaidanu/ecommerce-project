import { useEffect, useId, useRef } from 'react'

// Sidebar dari kanan. Default: setengah layar di laptop, penuh di tablet & HP
// (atur lewat `widthClass`). `footer` (opsional) menempel di bagian bawah.
// Tutup lewat tombol ×, klik latar gelap, atau tombol Esc.
export default function Drawer({
  open,
  onClose,
  title,
  subtitle,
  footer,
  widthClass = 'lg:w-1/2',
  children,
}) {
  const closeRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div className={`fixed inset-0 z-60 ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute inset-y-0 right-0 flex w-full flex-col bg-cream shadow-2xl transition-transform duration-300 ease-in-out ${widthClass} ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-navy/15 px-6 py-5 md:px-8">
          <div>
            <h2 id={titleId} className="font-serif text-2xl text-navy md:text-3xl">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-navy/70">{subtitle}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="grid size-9 shrink-0 cursor-pointer place-items-center text-2xl leading-none text-navy transition hover:bg-navy/10"
          >
            ×
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">{children}</div>

        {footer && <footer className="border-t border-navy/15 px-6 py-4 md:px-8">{footer}</footer>}
      </aside>
    </div>
  )
}
