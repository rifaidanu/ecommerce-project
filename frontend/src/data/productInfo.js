// Data dummy informasi produk, dikelompokkan per jenis produk (type)

const byType = {
  'T-Shirt': {
    details: [
      ['Material', 'Combed Cotton 30s (100% cotton)'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Medium, not see-through'],
      ['Collar', 'Ribbed crew neck'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [48, 68, 20], M: [50, 70, 21], L: [52, 72, 22], XL: [54, 74, 23] },
    },
    care: [
      'Machine wash cold, max 30°C',
      'Turn inside out before washing to protect the print',
      'Do not bleach',
      'Iron on medium heat, avoid the print',
    ],
  },
  Shirt: {
    details: [
      ['Material', 'Oxford cotton'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Medium, lightly textured'],
      ['Detail', 'Button front, buttoned cuffs'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [52, 72, 60], M: [54, 74, 61], L: [56, 76, 62], XL: [58, 78, 63] },
    },
    care: [
      'Wash cold or warm, max 40°C',
      'Hang right after washing to prevent wrinkles',
      'Do not bleach',
      'Iron on medium-high heat',
    ],
  },
  Hoodie: {
    details: [
      ['Material', 'Cotton Fleece 280gsm'],
      ['Fit', 'Relaxed fit'],
      ['Thickness', 'Thick, soft inside'],
      ['Detail', 'Drawstring hood, kangaroo pocket'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [54, 66, 60], M: [56, 68, 61], L: [58, 70, 62], XL: [60, 72, 63] },
    },
    care: [
      'Machine wash cold, max 30°C',
      'Turn inside out before washing',
      'Do not tumble dry',
      'Do not bleach',
    ],
  },
  Sweater: {
    details: [
      ['Material', 'Acrylic-wool blend knit'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Medium-thick, warm'],
      ['Detail', 'Ribbed collar, cuffs, and hem'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [52, 62, 58], M: [54, 64, 59], L: [56, 66, 60], XL: [58, 68, 61] },
    },
    care: [
      'Hand wash in cold water',
      'Do not wring; press gently to remove water',
      'Dry flat, do not hang',
      'Do not iron directly; use steam',
    ],
  },
  'Polo Shirt': {
    details: [
      ['Material', 'Cotton pique (CVC)'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Medium, textured and breathable'],
      ['Detail', 'Two-button polo collar, side slits'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [49, 68, 21], M: [51, 70, 22], L: [53, 72, 23], XL: [55, 74, 24] },
    },
    care: [
      'Machine wash cold, max 30°C',
      'Button the collar when washing to keep its shape',
      'Do not bleach',
      'Iron on medium heat',
    ],
  },
  'Crop Top': {
    details: [
      ['Material', 'Rib knit (cotton-spandex)'],
      ['Fit', 'Slim fit, cropped above the waist'],
      ['Thickness', 'Light-medium, very stretchy'],
      ['Detail', 'Round neck, ribbed seams'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [40, 40, 56], M: [42, 41, 57], L: [44, 42, 58], XL: [46, 43, 59] },
    },
    care: [
      'Hand wash or machine wash on a gentle cycle',
      'Do not wring hard so the rib keeps its shape',
      'Dry in the shade',
      'Do not iron on high heat',
    ],
  },
  Blazer: {
    details: [
      ['Material', 'Lined polyester-viscose'],
      ['Fit', 'Tailored fit'],
      ['Thickness', 'Medium, structured shoulders'],
      ['Detail', 'Notch lapel, single button, front pockets'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [46, 68, 58], M: [48, 70, 59], L: [50, 72, 60], XL: [52, 74, 61] },
    },
    care: [
      'Dry clean recommended',
      'Hang on a wide-shoulder hanger',
      'Steam iron from the inside',
      'Do not machine wash',
    ],
  },
  Sweatshirt: {
    details: [
      ['Material', 'Cotton Fleece 260gsm'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Thick, brushed fleece inside'],
      ['Detail', 'Round neck, ribbed cuffs and hem'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [52, 66, 59], M: [54, 68, 60], L: [56, 70, 61], XL: [58, 72, 62] },
    },
    care: [
      'Machine wash cold, max 30°C',
      'Turn inside out before washing',
      'Do not tumble dry',
      'Do not bleach',
    ],
  },
  Jacket: {
    details: [
      ['Material', 'Heavy denim / twill'],
      ['Fit', 'Regular fit'],
      ['Thickness', 'Thick, sturdy'],
      ['Detail', 'Button or zip front, side pockets'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [54, 64, 60], M: [56, 66, 61], L: [58, 68, 62], XL: [60, 70, 63] },
    },
    care: [
      'Wash separately the first time',
      'Turn the jacket inside out and wash cold',
      'Dry in the shade to keep the color from fading',
      'Do not bleach',
    ],
  },
  Blouse: {
    details: [
      ['Material', 'Rayon twill'],
      ['Fit', 'Loose fit'],
      ['Thickness', 'Thin, light and flowy'],
      ['Detail', 'V-neck, long buttoned sleeves'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [48, 62, 56], M: [50, 63, 57], L: [52, 64, 58], XL: [54, 65, 59] },
    },
    care: [
      'Hand wash in cold water',
      'Do not wring; hang while wet',
      'Iron on low heat from the inside',
      'Do not bleach',
    ],
  },
  Cardigan: {
    details: [
      ['Material', 'Chunky acrylic-wool blend knit'],
      ['Fit', 'Relaxed fit'],
      ['Thickness', 'Thick, warm'],
      ['Detail', 'Button front, V-neck'],
    ],
    sizeChart: {
      columns: ['Chest Width', 'Body Length', 'Sleeve Length'],
      rows: { S: [50, 58, 56], M: [52, 60, 57], L: [54, 62, 58], XL: [56, 64, 59] },
    },
    care: [
      'Hand wash in cold water',
      'Do not wring; press gently to remove water',
      'Dry flat, do not hang',
      'Do not iron directly; use steam',
    ],
  },
}

const modelInfo = {
  Men: 'Model is 178 cm tall and wears size L',
  Women: 'Model is 165 cm tall and wears size M',
}

export const shippingAndReturns = [
  'Orders are processed within 24 hours on business days',
  'Estimated delivery in 2–5 business days, depending on location',
  'Free shipping on orders of Rp. 200.000 or more',
  'Free size exchange within 7 days of delivery',
  'Returns accepted only for defective or wrong items, with tags still attached',
]

export const getProductInfo = (product) => {
  const info = byType[product.type] ?? byType['T-Shirt']
  return {
    ...info,
    modelInfo: modelInfo[product.category],
  }
}

// Panduan ukuran lengkap (cm) untuk drawer "Size Guide".
// Lebar Dada, Panjang Baju, dan Panjang Lengan diambil dari sizeChart di atas;
// ukuran lain diturunkan dari lebar dada (data dummy).
export const sizeGuideLabels = [
  'Chest Circumference',
  'Chest Width',
  'Body Length',
  'Shoulder Width',
  'Sleeve Length',
  'Arm Circumference',
  'Cuff Width',
  'Waist Circumference',
  'Hip Circumference',
]

export const getSizeGuide = (product) => {
  const { sizeChart } = byType[product.type] ?? byType['T-Shirt']
  const sizes = Object.keys(product.stock ?? sizeChart.rows).filter((s) => sizeChart.rows[s])

  const rows = sizes.map((size) => {
    const [chest, length, sleeve] = sizeChart.rows[size]
    const isShortSleeve = sleeve < 30
    return {
      size,
      values: {
        'Chest Circumference': chest * 2,
        'Chest Width': chest,
        'Body Length': length,
        'Shoulder Width': Math.round(chest * 0.86),
        'Sleeve Length': sleeve,
        'Arm Circumference': Math.round(chest * 0.7),
        'Cuff Width': Math.round(chest * (isShortSleeve ? 0.36 : 0.2)),
        'Waist Circumference': chest * 2 - 4,
        'Hip Circumference': chest * 2 + 2,
      },
    }
  })

  return { sizes, rows }
}

// --- Rekomendasi ukuran (logika dummy) ---
export const fitOptions = [
  { value: 'slim', label: 'Slim', ease: 4 },
  { value: 'regular', label: 'Regular', ease: 8 },
  { value: 'loose', label: 'Loose', ease: 14 },
]

// Kembalikan { size, estimated, tooSmall } atau null kalau data tidak cukup.
// Lingkar dada/pinggang tubuh diperkirakan dari tinggi & berat bila tidak diisi,
// lalu dicari ukuran terkecil yang lingkar dada & pinggang bajunya cukup
// untuk tubuh + kelonggaran sesuai preferensi fit.
export const recommendSize = (product, { height, weight, chest, waist, fit }) => {
  if (!height || !weight) return null
  const ease = fitOptions.find((f) => f.value === fit)?.ease ?? 8

  const bodyChest = chest || 0.25 * height + 0.6 * weight + 8
  const bodyWaist = waist || bodyChest - 10

  const { rows } = getSizeGuide(product)
  if (rows.length === 0) return null

  const match = rows.find(
    ({ values }) =>
      values['Chest Circumference'] >= bodyChest + ease && values['Waist Circumference'] >= bodyWaist + ease,
  )

  return {
    size: (match ?? rows[rows.length - 1]).size,
    estimated: !chest || !waist,
    tooSmall: !match,
  }
}
