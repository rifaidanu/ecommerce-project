import { useId, useState } from 'react'
import { ChevronDownIcon } from './icons.jsx'
import { getProductInfo, shippingAndReturns } from '../data/productInfo.js'

function Section({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()

  return (
    <div className="border-b border-navy/15">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-semibold text-navy"
        >
          {title}
          <ChevronDownIcon
            className={`size-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </h3>

      {/* Animasi tinggi: grid-rows 0fr <-> 1fr */}
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-sm leading-relaxed text-navy/80">{children}</div>
        </div>
      </div>
    </div>
  )
}

function BulletList({ items }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function ProductDetails({ product }) {
  const info = getProductInfo(product)
  // Hanya tampilkan ukuran yang memang dijual untuk produk ini
  const sizes = Object.keys(product.stock ?? info.sizeChart.rows).filter((s) => info.sizeChart.rows[s])

  return (
    <div className="border-t border-navy/15">
      <h2 className="sr-only">Product Information</h2>

      {product.description && (
        <Section title="Description" defaultOpen>
          <p>{product.description}</p>
        </Section>
      )}

      <Section title="Details & Materials">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          {info.details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-semibold text-navy">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Size Chart">
        <div className="overflow-x-auto">
          <table className="w-full min-w-80 border-collapse text-center">
            <caption className="mb-2 text-left text-xs text-navy/60">All measurements in cm</caption>
            <thead>
              <tr className="bg-navy text-white">
                <th scope="col" className="px-3 py-2 font-semibold">Size</th>
                {info.sizeChart.columns.map((col) => (
                  <th key={col} scope="col" className="px-3 py-2 font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((size) => (
                <tr key={size} className="border-b border-navy/10">
                  <th scope="row" className="px-3 py-2 font-semibold text-navy">
                    {size}
                  </th>
                  {info.sizeChart.rows[size].map((value, i) => (
                    <td key={i} className="px-3 py-2">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {info.modelInfo && <p className="mt-3 text-xs text-navy/70">{info.modelInfo}</p>}
      </Section>

      <Section title="Care">
        <BulletList items={info.care} />
      </Section>

      <Section title="Shipping & Returns">
        <BulletList items={shippingAndReturns} />
      </Section>
    </div>
  )
}
