import { Search } from 'lucide-react'
import { useNotesStore } from '../../features/notes/store/useNotesStore'

export function SearchBar() {
  const searchTerm = useNotesStore((state) => state.searchTerm)
  const searchNotes = useNotesStore((state) => state.searchNotes)

  return (
    <div className="relative min-w-0 flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
      <input
        value={searchTerm}
        onChange={(event) => searchNotes(event.target.value)}
        placeholder="Search title, content, or tags"
        className="h-11 w-full rounded-md border border-zinc-200 bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-4 focus:ring-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600 dark:focus:ring-zinc-800/70"
      />
    </div>
  )
}
