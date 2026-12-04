export default function ColorPicker({ colors, selected, onSelect, colorHex }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-navy md:text-base">
        Pilih Warna : <span className="font-normal text-navy/70">{selected}</span>
      </legend>

      <div className="mt-3 flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = color === selected
          return (
            <button
              key={color}
              type="button"
              onClick={() => onSelect(color)}
              aria-label={color}
              aria-pressed={isSelected}
              title={color}
              style={{ backgroundColor: colorHex[color] ?? '#ccc' }}
              className={`size-9 cursor-pointer rounded-full border border-navy/15 ring-offset-2 ring-offset-cream transition md:size-10 ${
                isSelected ? 'ring-2 ring-navy' : 'hover:scale-110'
              }`}
            />
          )
        })}
      </div>
    </fieldset>
  )
}
