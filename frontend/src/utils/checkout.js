// Serah-terima item dari keranjang ke checkout (belum ada state global / backend)
const KEY = 'checkoutItems'

export const saveCheckoutItems = (items) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // sessionStorage bisa tidak tersedia; checkout akan memakai data contoh
  }
}

export const loadCheckoutItems = () => {
  try {
    const items = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}
