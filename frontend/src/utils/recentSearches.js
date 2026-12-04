// Riwayat pencarian terakhir, disimpan di localStorage browser
const KEY = 'recentSearches'
const MAX = 6

export const getRecentSearches = () => {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(list) ? list.filter((q) => typeof q === 'string') : []
  } catch {
    return []
  }
}

const save = (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    // localStorage bisa tidak tersedia (mode privat); abaikan saja
  }
}

export const addRecentSearch = (query) => {
  const q = query.trim()
  if (!q) return
  const rest = getRecentSearches().filter((item) => item.toLowerCase() !== q.toLowerCase())
  save([q, ...rest].slice(0, MAX))
}

export const removeRecentSearch = (query) => save(getRecentSearches().filter((item) => item !== query))

export const clearRecentSearches = () => save([])
