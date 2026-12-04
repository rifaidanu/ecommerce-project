import { productColors } from './productFilters.js'

// Kata tambahan supaya pencarian bahasa Indonesia/Inggris sama-sama ketemu
const genderWords = {
  Men: 'pria men man cowok laki',
  Women: 'wanita women woman cewek perempuan',
}
const typeWords = {
  'T-Shirt': 'kaos tshirt tee',
  Shirt: 'kemeja shirt',
  'Polo Shirt': 'polo kerah',
  Hoodie: 'hoodie tudung',
  Sweatshirt: 'sweatshirt crewneck',
  Sweater: 'sweater rajut knitwear',
  Jacket: 'jaket jacket',
  Blouse: 'blouse blus atasan',
  'Crop Top': 'croptop crop atasan',
  Cardigan: 'cardigan kardigan rajut knitwear',
  Blazer: 'blazer jas',
}

// Nama warna dalam bahasa Indonesia, supaya "kaos hitam" tetap ketemu
const colorWords = {
  White: 'putih',
  Black: 'hitam',
  Grey: 'abu abuabu gray',
  'Light Blue': 'biru muda',
  'Denim Blue': 'biru denim',
  Maroon: 'merah marun',
  Cream: 'krem',
  Orange: 'oranye jingga',
  Yellow: 'kuning',
  Mustard: 'kuning mustard',
  Brown: 'cokelat coklat',
  Green: 'hijau',
  Navy: 'biru dongker',
  Lilac: 'ungu lilac',
  Purple: 'ungu',
  Red: 'merah',
  'Brick Red': 'merah bata',
  'Army Green': 'hijau army',
  Terracotta: 'terakota',
  Teal: 'hijau tosca',
  'Dark Green': 'hijau tua',
  Pink: 'merah muda',
}

// "T-Shirt" -> "tshirt", huruf kecil, tanpa aksen/tanda baca
const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/-/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const toWords = (text) => normalize(text).split(' ').filter(Boolean)

// Cari produk: setiap kata di query harus menjadi awal dari salah satu kata
// di nama, jenis, gender, atau warna produk.
// Contoh: "kaos hitam", "hoodie wanita", "polo", "t-shirt".
export const searchProducts = (products, query) => {
  const queryWords = toWords(query)
  if (queryWords.length === 0) return []

  return products
    .map((p) => {
      const nameWords = toWords(`${p.name} ${p.type} ${typeWords[p.type] ?? ''}`)
      const allWords = [
        ...nameWords,
        ...toWords(genderWords[p.category] ?? p.category),
        ...toWords(productColors(p).map((c) => `${c} ${colorWords[c] ?? ''}`).join(' ')),
      ]
      const matches = (words, q) => words.some((w) => w.startsWith(q))
      if (!queryWords.every((q) => matches(allWords, q))) return null

      // Relevansi: kata persis di nama/jenis = 2, awalan kata = 1
      const score = queryWords.reduce(
        (sum, q) => sum + (nameWords.includes(q) ? 2 : matches(nameWords, q) ? 1 : 0),
        0,
      )
      return { p, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map(({ p }) => p)
}
