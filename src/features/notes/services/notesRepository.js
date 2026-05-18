import { STORAGE_KEYS } from '../../../constants/storage'
import { localStorageService } from '../../../services/localStorageService'

const seedNotes = [
  {
    id: 'seed-product-roadmap',
    title: 'Product roadmap review',
    content: 'Collect feedback, decide next sprint priorities, and pin unresolved decisions.',
    tags: ['planning', 'work'],
    pinned: true,
    position: 1000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'seed-research-ideas',
    title: 'Research ideas',
    content: 'Explore faster capture flows, better tag discovery, and keyboard-first editing.',
    tags: ['research'],
    pinned: false,
    position: 2000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const notesRepository = {
  async list() {
    return localStorageService.get(STORAGE_KEYS.notes, seedNotes)
  },

  async saveAll(notes) {
    localStorageService.set(STORAGE_KEYS.notes, notes)
    return notes
  },
}
