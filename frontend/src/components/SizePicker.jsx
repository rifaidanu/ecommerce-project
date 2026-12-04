// stock: { S: 12, M: 20, ... } — ukuran dengan stok 0 tidak bisa dipilih
export default function SizePicker({ stock, selected, onSelect }) {
  const sizes = Object.keys(stock)
  const selectedStock = selected ? stock[selected] : null

  return (
    <div role="group" aria-labelledby="size-picker-label">
      <div className="flex items-baseline justify-between gap-4">
        <p id="size-picker-label" className="text-sm font-semibold text-navy md:text-base">
          Select Size:
        </p>
        {selectedStock != null && (
          <p className="text-xs font-semibold text-navy md:text-sm">Stock: {selectedStock}</p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = size === selected
          const soldOut = stock[size] === 0
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              disabled={soldOut}
              aria-pressed={isSelected}
              aria-label={soldOut ? `${size} (sold out)` : size}
              className={`min-w-11 border-[1.5px] px-3 py-1 text-sm font-bold transition ${
                isSelected
                  ? 'border-navy bg-navy text-white'
                  : soldOut
                    ? 'cursor-not-allowed border-navy/20 text-navy/30 line-through'
                    : 'cursor-pointer border-navy text-navy hover:bg-navy/10'
              }`}
            >
              {size}
            </button>
          )
        })}
      </div>
    </div>
  )
}
