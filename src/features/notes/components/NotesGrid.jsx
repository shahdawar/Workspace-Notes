import { useCallback, useMemo } from 'react'
import { closestCenter, DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import { NoteCard } from './NoteCard'
import { EmptyState } from './EmptyState'
import { useNotesStore } from '../store/useNotesStore'

export function NotesGrid({ onEditNote, onCreateNote }) {
  const notes = useNotesStore((state) => state.filteredNotes)
  const loading = useNotesStore((state) => state.loadingState.booting)
  const reorderNotes = useNotesStore((state) => state.reorderNotes)
  const deleteNote = useNotesStore((state) => state.deleteNote)
  const pinNote = useNotesStore((state) => state.pinNote)
  const setDraggingState = useNotesStore((state) => state.setDraggingState)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))
  const noteIds = useMemo(() => notes.map((note) => note.id), [notes])

  const handleDragStart = useCallback(
    ({ active }) => setDraggingState({ activeId: active.id, overId: null }),
    [setDraggingState],
  )

  const handleDragOver = useCallback(
    ({ active, over }) => setDraggingState({ activeId: active?.id || null, overId: over?.id || null }),
    [setDraggingState],
  )

  const handleDragEnd = useCallback(
    ({ active, over }) => {
      setDraggingState({ activeId: null, overId: null })
      if (over) reorderNotes(active.id, over.id)
    },
    [reorderNotes, setDraggingState],
  )

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-56 animate-pulse rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" />
        ))}
      </div>
    )
  }

  if (!notes.length) return <EmptyState onCreateNote={onCreateNote} />

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
      <SortableContext items={noteIds} strategy={rectSortingStrategy}>
        <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onEdit={onEditNote} onDelete={deleteNote} onTogglePin={pinNote} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
