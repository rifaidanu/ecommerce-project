import Drawer from './Drawer.jsx'
import { getProductInfo, getSizeGuide, sizeGuideLabels } from '../data/productInfo.js'

export default function SizeGuideDrawer({ open, onClose, product }) {
  const { sizes, rows } = getSizeGuide(product)
  const { modelInfo } = getProductInfo(product)

  return (
    <Drawer open={open} onClose={onClose} title="Size Guide" subtitle={product.name}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-96 border-collapse text-sm">
          <caption className="mb-3 text-left text-xs text-navy/60">All measurements in cm</caption>
          <thead>
            <tr className="bg-navy text-white">
              <th scope="col" className="px-4 py-3 text-left font-semibold">
                Size
              </th>
              {sizes.map((size) => (
                <th key={size} scope="col" className="px-4 py-3 text-center font-semibold">
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizeGuideLabels.map((label) => (
              <tr key={label} className="border-b border-navy/10 even:bg-navy/[0.03]">
                <th scope="row" className="px-4 py-3 text-left font-medium text-navy">
                  {label}
                </th>
                {rows.map(({ size, values }) => (
                  <td key={size} className="px-4 py-3 text-center text-navy/80">
                    {values[label]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modelInfo && <p className="mt-4 text-xs text-navy/70">{modelInfo}</p>}
      <p className="mt-2 text-xs text-navy/60">Measurements may vary by 1–2 cm due to the production process.</p>
    </Drawer>
  )
}
