import { sampleCases } from '../data/sampleCases.js'

const STORAGE_KEY = 'casequential-cases'
const LEGACY_STORAGE_KEY = 'carequential-cases'

export function loadCases() {
  try {
    const savedCases = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    const parsedCases = savedCases ? JSON.parse(savedCases) : null
    return Array.isArray(parsedCases) ? parsedCases : sampleCases
  } catch {
    return sampleCases
  }
}

export function saveCases(cases) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases))
  } catch {
    // The app remains usable when browser storage is unavailable or full.
  }
}
