import { useLayoutEffect, useRef, useState } from 'react'

// Deretan link kategori dengan satu garis bawah yang bergeser ke item aktif.
// items: [{ key, label, path, active }]
export default function CategoryTabs({ items, label, onNavigate }) {
  const navRef = useRef(null)
  const linkRefs = useRef({})
  const [indicator, setIndicator] = useState(null) // { left, top, width }
  const [animate, setAnimate] = useState(false)

  const activeKey = items.find((i) => i.active)?.key

  // Ukur posisi item aktif; ukur ulang saat item aktif berubah atau layar di-resize
  useLayoutEffect(() => {
    const measure = () => {
      const el = linkRefs.current[activeKey]
      if (!el) return setIndicator(null)
      setIndicator({ left: el.offsetLeft, top: el.offsetTop + el.offsetHeight - 2, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeKey, items.length])

  // Posisi pertama langsung muncul tanpa animasi; berikutnya baru bergeser
  useLayoutEffect(() => {
    if (indicator && !animate) {
      const id = requestAnimationFrame(() => setAnimate(true))
      return () => cancelAnimationFrame(id)
    }
  }, [indicator, animate])

  // Di HP (deretan bisa digeser), geser deretan saja supaya item aktif terlihat
  useLayoutEffect(() => {
    const nav = navRef.current
    const el = linkRefs.current[activeKey]
    if (!nav || !el) return
    const left = el.offsetLeft
    const right = left + el.offsetWidth
    if (left < nav.scrollLeft) nav.scrollTo({ left: left - 24, behavior: 'smooth' })
    else if (right > nav.scrollLeft + nav.clientWidth)
      nav.scrollTo({ left: right - nav.clientWidth + 24, behavior: 'smooth' })
  }, [activeKey])

  return (
    <nav ref={navRef} aria-label={label} className="-mx-6 mt-4 overflow-x-auto px-6 md:mx-0 md:px-0">
      <ul className="relative flex gap-5 pb-1.5 md:flex-wrap md:gap-x-6 md:gap-y-2">
        {items.map((item) => (
          <li key={item.key}>
            <a
              ref={(el) => (linkRefs.current[item.key] = el)}
              href={item.path}
              onClick={(e) => {
                if (!onNavigate) return
                e.preventDefault()
                onNavigate(item.path)
              }}
              aria-current={item.active ? 'page' : undefined}
              className={`block shrink-0 whitespace-nowrap pb-1 text-[11px] transition-colors duration-300 md:text-xs ${
                item.active ? 'font-semibold text-navy' : 'font-light text-navy/70 hover:text-navy'
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}

        {indicator && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute h-0.5 bg-navy ${
              animate ? 'transition-[left,top,width] duration-300 ease-out' : ''
            }`}
            style={{ left: indicator.left, top: indicator.top, width: indicator.width }}
          />
        )}
      </ul>
    </nav>
  )
}
