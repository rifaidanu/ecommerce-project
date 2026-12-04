const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
}

export const SearchIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)

export const HeartIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4Z" />
  </svg>
)

export const UserIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="7.5" r="3.5" />
    <path d="M5 21v-3.5A3.5 3.5 0 0 1 8.5 14h7a3.5 3.5 0 0 1 3.5 3.5V21" />
  </svg>
)

export const CartIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.3h9.4a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6" />
    <circle cx="9.5" cy="20.5" r="1.3" />
    <circle cx="17.5" cy="20.5" r="1.3" />
  </svg>
)

export const MenuIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
)

export const ChevronLeftIcon = (p) => (
  <svg {...base} {...p}>
    <path d="m15 5-7 7 7 7" />
  </svg>
)

export const ChevronRightIcon = (p) => (
  <svg {...base} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
)

export const ChevronDownIcon = (p) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const TrashIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16" />
    <path d="M10 11v6M14 11v6" />
    <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
    <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
)

export const BagIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
)

export const CheckIcon = (p) => (
  <svg {...base} strokeWidth={2.5} {...p}>
    <path d="m5 12 5 5L20 7" />
  </svg>
)

export const StarIcon = (p) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}>
    <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z" />
  </svg>
)

export const HomeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 10.5 12 3.5l8.5 7" />
    <path d="M5.5 9v11h13V9" />
    <path d="M10 20v-5.5h4V20" />
  </svg>
)

export const TruckIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2.5 6.5h11v10h-11z" />
    <path d="M13.5 9.5h4l3 3.5v3.5h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
)

export const RulerIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2.5 15.5 15.5 2.5l6 6-13 13-6-6Z" />
    <path d="m6.5 11.5 2 2M9.5 8.5l1.5 1.5M12.5 5.5l2 2M8 10l1 1M11 7l1 1" />
  </svg>
)

export const HangerIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 7.5a2.2 2.2 0 1 1 2.2-2.2c0 1-.7 1.6-1.4 2-.5.3-.8.8-.8 1.3v.4" />
    <path d="M12 9 3.2 15.2a1.3 1.3 0 0 0 .8 2.3h16a1.3 1.3 0 0 0 .8-2.3L12 9Z" />
  </svg>
)

export const SortIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M7 4v16M3.5 7.5 7 4l3.5 3.5" />
    <path d="M17 20V4M13.5 16.5 17 20l3.5-3.5" />
  </svg>
)

export const FilterIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
    <circle cx="15" cy="6" r="2" />
    <circle cx="9" cy="12" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
)

export const MapPinIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)

export const CashIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="1" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6 9.5v5M18 9.5v5" />
  </svg>
)

export const BankIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 9.5 12 4l9 5.5H3Z" />
    <path d="M5.5 10v7M10 10v7M14 10v7M18.5 10v7M3.5 20h17" />
  </svg>
)

export const CreditCardIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="1.5" />
    <path d="M2.5 9.5h19M6 15h4" />
  </svg>
)

export const TicketIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3v4Z" transform="translate(0 2)" />
    <path d="M14 6v2M14 11v2M14 16v2" />
  </svg>
)
