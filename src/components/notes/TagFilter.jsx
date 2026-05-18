import { useMemo } from 'react'
import { Badge } from '../ui/Badge'
import { useNotesStore } from '../../features/notes/store/useNotesStore'
import { getAllTags } from '../../features/notes/utils/noteFilters'

export function TagFilter() {
  const notes = useNotesStore((state) => state.notes)
  const selectedTag = useNotesStore((state) => state.selectedTag)
  const filterNotes = useNotesStore((state) => state.filterNotes)
  const tags = useMemo(() => getAllTags(notes), [notes])

  return (
    <div className="flex flex-wrap gap-2 lg:block lg:space-y-2">
      <button type="button" onClick={() => filterNotes(null)} className="block text-left">
        <Badge active={!selectedTag}>All notes</Badge>
      </button>
      {tags.map((tag) => (
        <button key={tag} type="button" onClick={() => filterNotes(tag)} className="block text-left">
          <Badge active={selectedTag === tag}>#{tag}</Badge>
        </button>
      ))}
    </div>
  )
}
