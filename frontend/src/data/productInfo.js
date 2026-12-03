// Data dummy informasi produk, dikelompokkan per jenis produk (type)

const byType = {
  'T-Shirt': {
    details: [
      ['Bahan', 'Cotton Combed 30s (100% katun)'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Sedang, tidak menerawang'],
      ['Kerah', 'Crew neck dengan rib'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [48, 68, 20], M: [50, 70, 21], L: [52, 72, 22], XL: [54, 74, 23] },
    },
    care: [
      'Cuci dengan air dingin, maksimal 30°C',
      'Balik pakaian sebelum dicuci agar sablon awet',
      'Jangan gunakan pemutih',
      'Setrika suhu sedang, hindari bagian sablon',
    ],
  },
  Shirt: {
    details: [
      ['Bahan', 'Katun Oxford'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Sedang, sedikit bertekstur'],
      ['Detail', 'Kancing depan, manset berkancing'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [52, 72, 60], M: [54, 74, 61], L: [56, 76, 62], XL: [58, 78, 63] },
    },
    care: [
      'Cuci dengan air dingin atau hangat, maksimal 40°C',
      'Gantung segera setelah dicuci agar tidak kusut',
      'Jangan gunakan pemutih',
      'Setrika suhu sedang-tinggi',
    ],
  },
  Hoodie: {
    details: [
      ['Bahan', 'Cotton Fleece 280gsm'],
      ['Fit', 'Relaxed fit'],
      ['Ketebalan', 'Tebal, bagian dalam lembut'],
      ['Detail', 'Tudung dengan tali serut, kantong kanguru'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [54, 66, 60], M: [56, 68, 61], L: [58, 70, 62], XL: [60, 72, 63] },
    },
    care: [
      'Cuci dengan air dingin, maksimal 30°C',
      'Balik pakaian sebelum dicuci',
      'Jangan dikeringkan dengan mesin pengering',
      'Jangan gunakan pemutih',
    ],
  },
  Sweater: {
    details: [
      ['Bahan', 'Rajut campuran akrilik dan wol'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Sedang-tebal, hangat'],
      ['Detail', 'Rib di kerah, manset, dan bagian bawah'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [52, 62, 58], M: [54, 64, 59], L: [56, 66, 60], XL: [58, 68, 61] },
    },
    care: [
      'Cuci dengan tangan menggunakan air dingin',
      'Jangan diperas, tekan perlahan untuk membuang air',
      'Keringkan dengan dibentangkan, jangan digantung',
      'Jangan disetrika langsung, gunakan uap',
    ],
  },
  'Polo Shirt': {
    details: [
      ['Bahan', 'Katun Pique (CVC)'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Sedang, bertekstur dan adem'],
      ['Detail', 'Kerah polo dengan 2 kancing, belahan samping'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [49, 68, 21], M: [51, 70, 22], L: [53, 72, 23], XL: [55, 74, 24] },
    },
    care: [
      'Cuci dengan air dingin, maksimal 30°C',
      'Kancingkan kerah saat dicuci agar bentuknya terjaga',
      'Jangan gunakan pemutih',
      'Setrika suhu sedang',
    ],
  },
  'Crop Top': {
    details: [
      ['Bahan', 'Rib knit (katun-spandex)'],
      ['Fit', 'Slim fit, panjang di atas pinggang'],
      ['Ketebalan', 'Tipis-sedang, sangat lentur'],
      ['Detail', 'Kerah bulat, jahitan rib'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [40, 40, 56], M: [42, 41, 57], L: [44, 42, 58], XL: [46, 43, 59] },
    },
    care: [
      'Cuci dengan tangan atau mesin mode lembut',
      'Jangan diperas terlalu kuat agar rib tidak melar',
      'Keringkan di tempat teduh',
      'Jangan disetrika suhu tinggi',
    ],
  },
  Blazer: {
    details: [
      ['Bahan', 'Polyester-viscose dengan furing'],
      ['Fit', 'Tailored fit'],
      ['Ketebalan', 'Sedang, struktur bahu tegas'],
      ['Detail', 'Kerah notch lapel, 1 kancing, saku depan'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [46, 68, 58], M: [48, 70, 59], L: [50, 72, 60], XL: [52, 74, 61] },
    },
    care: [
      'Disarankan dry clean',
      'Gantung dengan hanger berbahu lebar',
      'Setrika uap dari bagian dalam',
      'Jangan dicuci dengan mesin',
    ],
  },
  Sweatshirt: {
    details: [
      ['Bahan', 'Cotton Fleece 260gsm'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Tebal, bagian dalam berbulu halus'],
      ['Detail', 'Kerah bulat, rib di manset dan bagian bawah'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [52, 66, 59], M: [54, 68, 60], L: [56, 70, 61], XL: [58, 72, 62] },
    },
    care: [
      'Cuci dengan air dingin, maksimal 30°C',
      'Balik pakaian sebelum dicuci',
      'Jangan dikeringkan dengan mesin pengering',
      'Jangan gunakan pemutih',
    ],
  },
  Jacket: {
    details: [
      ['Bahan', 'Denim / twill tebal'],
      ['Fit', 'Regular fit'],
      ['Ketebalan', 'Tebal, kokoh'],
      ['Detail', 'Kancing atau resleting depan, saku samping'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [54, 64, 60], M: [56, 66, 61], L: [58, 68, 62], XL: [60, 70, 63] },
    },
    care: [
      'Cuci terpisah pada pencucian pertama',
      'Balik jaket dan cuci dengan air dingin',
      'Jemur di tempat teduh agar warna tidak cepat pudar',
      'Jangan gunakan pemutih',
    ],
  },
  Blouse: {
    details: [
      ['Bahan', 'Rayon twill'],
      ['Fit', 'Loose fit'],
      ['Ketebalan', 'Tipis, ringan dan jatuh'],
      ['Detail', 'Kerah V, lengan panjang berkancing'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [48, 62, 56], M: [50, 63, 57], L: [52, 64, 58], XL: [54, 65, 59] },
    },
    care: [
      'Cuci dengan tangan menggunakan air dingin',
      'Jangan diperas, gantung selagi basah',
      'Setrika suhu rendah dari bagian dalam',
      'Jangan gunakan pemutih',
    ],
  },
  Cardigan: {
    details: [
      ['Bahan', 'Rajut tebal campuran akrilik dan wol'],
      ['Fit', 'Relaxed fit'],
      ['Ketebalan', 'Tebal, hangat'],
      ['Detail', 'Kancing depan, kerah V'],
    ],
    sizeChart: {
      columns: ['Lebar Dada', 'Panjang Badan', 'Panjang Lengan'],
      rows: { S: [50, 58, 56], M: [52, 60, 57], L: [54, 62, 58], XL: [56, 64, 59] },
    },
    care: [
      'Cuci dengan tangan menggunakan air dingin',
      'Jangan diperas, tekan perlahan untuk membuang air',
      'Keringkan dengan dibentangkan, jangan digantung',
      'Jangan disetrika langsung, gunakan uap',
    ],
  },
}

const modelInfo = {
  Pria: 'Tinggi model 178 cm, memakai ukuran L',
  Wanita: 'Tinggi model 165 cm, memakai ukuran M',
}

export const shippingAndReturns = [
  'Pesanan diproses dalam 1×24 jam pada hari kerja',
  'Estimasi pengiriman 2–5 hari kerja, tergantung lokasi',
  'Gratis ongkir untuk belanja minimal Rp. 200.000',
  'Tukar ukuran gratis dalam 7 hari setelah barang diterima',
  'Retur hanya untuk produk cacat atau salah kirim, label masih terpasang',
]

export const getProductInfo = (product) => {
  const info = byType[product.type] ?? byType['T-Shirt']
  return {
    ...info,
    modelInfo: modelInfo[product.category],
  }
}

// Panduan ukuran lengkap (cm) untuk drawer "Panduan Ukuran".
// Lebar Dada, Panjang Baju, dan Panjang Lengan diambil dari sizeChart di atas;
// ukuran lain diturunkan dari lebar dada (data dummy).
export const sizeGuideLabels = [
  'Lingkar Dada',
  'Lebar Dada',
  'Panjang Baju',
  'Lebar Bahu',
  'Panjang Lengan',
  'Lingkar Lengan',
  'Lebar Pergelangan',
  'Lingkar Pinggang',
  'Lingkar Pinggul',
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
        'Lingkar Dada': chest * 2,
        'Lebar Dada': chest,
        'Panjang Baju': length,
        'Lebar Bahu': Math.round(chest * 0.86),
        'Panjang Lengan': sleeve,
        'Lingkar Lengan': Math.round(chest * 0.7),
        'Lebar Pergelangan': Math.round(chest * (isShortSleeve ? 0.36 : 0.2)),
        'Lingkar Pinggang': chest * 2 - 4,
        'Lingkar Pinggul': chest * 2 + 2,
      },
    }
  })

  return { sizes, rows }
}

// --- Rekomendasi ukuran (logika dummy) ---
export const fitOptions = [
  { value: 'slim', label: 'Pas Badan', ease: 4 },
  { value: 'regular', label: 'Regular', ease: 8 },
  { value: 'loose', label: 'Longgar', ease: 14 },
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
      values['Lingkar Dada'] >= bodyChest + ease && values['Lingkar Pinggang'] >= bodyWaist + ease,
  )

  return {
    size: (match ?? rows[rows.length - 1]).size,
    estimated: !chest || !waist,
    tooSmall: !match,
  }
}
