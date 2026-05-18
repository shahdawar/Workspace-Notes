import { create } from 'zustand'
import { toast } from 'react-hot-toast'
import { notesRepository } from '../services/notesRepository'
import { createNote } from '../utils/noteFactory'
import { getFilteredNotes, sortNotes } from '../utils/noteFilters'

const syncFiltered = (state) => ({
  filteredNotes: getFilteredNotes(state.notes, state.searchTerm, state.selectedTag),
})

const persist = async (notes) => notesRepository.saveAll(notes)

export const useNotesStore = create((set, get) => ({
  notes: [],
  filteredNotes: [],
  searchTerm: '',
  selectedTag: null,
  draggingState: { activeId: null, overId: null },
  loadingState: { booting: true, mutating: false },
  notifications: [],
  errors: null,

  initialize: async () => {
    try {
      set((state) => ({ loadingState: { ...state.loadingState, booting: true }, errors: null }))
      const notes = await notesRepository.list()
      set((state) => ({ notes: sortNotes(notes), ...syncFiltered({ ...state, notes }), loadingState: { ...state.loadingState, booting: false } }))
    } catch (error) {
      set((state) => ({ errors: error.message, loadingState: { ...state.loadingState, booting: false } }))
      toast.error('Could not load notes')
    }
  },

  addNote: async (input) => {
    const maxPosition = Math.max(0, ...get().notes.map((note) => note.position))
    const note = createNote(input, maxPosition + 1000)
    const notes = sortNotes([note, ...get().notes])
    set((state) => ({ notes, ...syncFiltered({ ...state, notes }) }))
    await persist(notes)
    toast.success('Note created')
  },

  updateNote: async (id, input) => {
    const notes = get().notes.map((note) =>
      note.id === id ? { ...note, ...input, updatedAt: new Date().toISOString() } : note,
    )
    set((state) => ({ notes, ...syncFiltered({ ...state, notes }) }))
    await persist(notes)
    toast.success('Note updated')
  },

  deleteNote: async (id) => {
    const notes = get().notes.filter((note) => note.id !== id)
    set((state) => ({ notes, ...syncFiltered({ ...state, notes }) }))
    await persist(notes)
    toast.success('Note deleted')
  },

  pinNote: async (id) => {
    const notes = get().notes.map((note) =>
      note.id === id ? { ...note, pinned: !note.pinned, updatedAt: new Date().toISOString() } : note,
    )
    set((state) => ({ notes: sortNotes(notes), ...syncFiltered({ ...state, notes }) }))
    await persist(notes)
  },

  reorderNotes: async (activeId, overId) => {
    if (!activeId || !overId || activeId === overId) return

    const ordered = sortNotes(get().notes)
    const oldIndex = ordered.findIndex((note) => note.id === activeId)
    const newIndex = ordered.findIndex((note) => note.id === overId)
    if (oldIndex < 0 || newIndex < 0) return

    const moved = [...ordered]
    const [item] = moved.splice(oldIndex, 1)
    moved.splice(newIndex, 0, item)
    const notes = moved.map((note, index) => ({ ...note, position: (index + 1) * 1000 }))

    set((state) => ({ notes, draggingState: { activeId: null, overId: null }, ...syncFiltered({ ...state, notes }) }))
    await persist(notes)
    toast.success('Notes reordered')
  },

  setDraggingState: (draggingState) => set({ draggingState }),

  filterNotes: (selectedTag) =>
    set((state) => ({ selectedTag, ...syncFiltered({ ...state, selectedTag }) })),

  searchNotes: (searchTerm) =>
    set((state) => ({ searchTerm, ...syncFiltered({ ...state, searchTerm }) })),
}))
