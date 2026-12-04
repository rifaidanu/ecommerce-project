// 500 -> "500", 1200 -> "1,2rb", 2000 -> "2rb"
export const formatCount = (n) =>
  n < 1000 ? String(n) : (Math.floor(n / 100) / 10).toLocaleString('en-US') + 'k'

export const formatRupiah = (n) => 'Rp. ' + n.toLocaleString('id-ID')
