import { useCallback, useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { TagFilter } from '../components/notes/TagFilter'
import { NotesGrid } from '../features/notes/components/NotesGrid'
import { NoteModal } from '../features/notes/components/NoteModal'
import { useNotesController } from '../features/notes/hooks/useNotesController'
import { useNotesStore } from '../features/notes/store/useNotesStore'

export function NotesPage() {
  useNotesController()
  const [activeNote, setActiveNote] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const notes = useNotesStore((state) => state.notes)
  const filteredNotes = useNotesStore((state) => state.filteredNotes)
  const addNote = useNotesStore((state) => state.addNote)
  const updateNote = useNotesStore((state) => state.updateNote)
  const selectedTag = useNotesStore((state) => state.selectedTag)

  const heading = useMemo(() => (selectedTag ? `#${selectedTag}` : 'All notes'), [selectedTag])

  const openCreate = useCallback(() => {
    setActiveNote(null)
    setModalOpen(true)
  }, [])

  const openEdit = useCallback((note) => {
    setActiveNote(note)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => setModalOpen(false), [])

  const submitNote = useCallback(
    async (values) => {
      if (activeNote) {
        await updateNote(activeNote.id, values)
      } else {
        await addNote(values)
      }
    },
    [activeNote, addNote, updateNote],
  )

  return (
    <AppShell onCreateNote={openCreate}>
      <section className="px-4 py-5 sm:px-6">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Notes dashboard</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Showing {filteredNotes.length} of {notes.length} notes
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900 lg:hidden">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal size={16} />
              Filters
            </div>
            <TagFilter />
          </div>
        </div>

        <NotesGrid onEditNote={openEdit} onCreateNote={openCreate} />
      </section>

      <NoteModal open={modalOpen} note={activeNote} onClose={closeModal} onSubmit={submitNote} />
    </AppShell>
  )
}
