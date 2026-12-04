const stepBtn =
  'grid w-10 cursor-pointer place-items-center text-lg font-semibold text-navy transition hover:bg-navy/10 disabled:cursor-not-allowed disabled:text-navy/30 disabled:hover:bg-transparent'

export default function QuantityStepper({ value, min = 1, max, onChange }) {
  return (
    <div className="flex h-12 shrink-0 border-[1.5px] border-navy">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className={stepBtn}
      >
        −
      </button>
      <span aria-live="polite" className="grid w-10 place-items-center text-sm font-bold text-navy">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        disabled={max != null && value >= max}
        className={stepBtn}
      >
        +
      </button>
    </div>
  )
}
