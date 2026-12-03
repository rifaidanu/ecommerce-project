import { HomeIcon } from './icons.jsx'

// items: [{ label, path? }] — item terakhir dianggap halaman saat ini
export default function Breadcrumb({ items, onNavigate }) {
  const handleClick = (event, path) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(path)
  }

  return (
    <nav aria-label="Breadcrumb" className="text-[11px] text-navy md:text-xs">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a
            href="/"
            onClick={(e) => handleClick(e, '/')}
            aria-label="Beranda"
            className="block transition hover:text-navy/60"
          >
            <HomeIcon className="size-4" />
          </a>
        </li>

        {items.map((item, i) => {
          const isCurrent = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-navy/50">/</span>
              {isCurrent ? (
                <span aria-current="page" className="text-navy/70">{item.label}</span>
              ) : item.path ? (
                <a
                  href={item.path}
                  onClick={(e) => handleClick(e, item.path)}
                  className="transition hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
