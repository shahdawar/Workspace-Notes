import { NotebookPen, Pin, Tags } from 'lucide-react'
import { TagFilter } from '../notes/TagFilter'
import { useNotesStore } from '../../features/notes/store/useNotesStore'

export function Sidebar() {
  const notesCount = useNotesStore((state) => state.notes.length)
  const pinnedCount = useNotesStore((state) => state.notes.filter((note) => note.pinned).length)

  return (
    <aside className="hidden w-72 shrink-0 border-r border-zinc-200 bg-white px-4 py-5 dark:border-zinc-800 dark:bg-zinc-900/60 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
          <NotebookPen size={20} />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight">Workspace Notes</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Persistent local workspace</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Notes</p>
          <p className="mt-1 text-xl font-bold">{notesCount}</p>
        </div>
        <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <Pin size={13} />
            Pinned
          </div>
          <p className="mt-1 text-xl font-bold">{pinnedCount}</p>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <Tags size={16} />
        Tags
      </div>
      <TagFilter />
    </aside>
  )
}
