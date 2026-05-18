import { memo, useCallback } from 'react'
import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'
import { GripVertical, Pencil, Pin, PinOff, Trash2 } from 'lucide-react'
import { IconButton } from '../../../components/ui/IconButton'
import { Badge } from '../../../components/ui/Badge'
import { cn } from '../../../utils/cn'

function NoteCardBase({ note, onEdit, onDelete, onTogglePin }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: note.id })

  const handleEdit = useCallback(() => onEdit(note), [note, onEdit])
  const handleDelete = useCallback(() => onDelete(note.id), [note.id, onDelete])
  const handlePin = useCallback(() => onTogglePin(note.id), [note.id, onTogglePin])

  return (
    <article
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'group flex min-h-56 flex-col rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900',
        isDragging && 'relative z-20 opacity-80 shadow-xl',
        note.pinned && 'border-zinc-950 dark:border-zinc-100',
      )}
    >
      <div className="mb-3 flex items-start gap-2">
        <button
          className="mt-0.5 cursor-grab rounded-md p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 active:cursor-grabbing dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          type="button"
          aria-label="Drag note"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
        <h3 className="min-w-0 flex-1 text-pretty text-base font-bold leading-snug text-zinc-950 dark:text-zinc-50">
          {note.title}
        </h3>
        <IconButton label={note.pinned ? 'Unpin note' : 'Pin note'} onClick={handlePin}>
          {note.pinned ? <PinOff size={16} /> : <Pin size={16} />}
        </IconButton>
      </div>

      <p className="mb-4 line-clamp-6 flex-1 whitespace-pre-wrap text-sm leading-6 text-zinc-600 dark:text-zinc-300">
        {note.content}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {note.tags.map((tag) => (
          <Badge key={tag}>#{tag}</Badge>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-400 dark:border-zinc-800">
        <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
        <div className="flex gap-2">
          <IconButton label="Edit note" onClick={handleEdit}>
            <Pencil size={15} />
          </IconButton>
          <IconButton label="Delete note" onClick={handleDelete} className="hover:text-red-600 dark:hover:text-red-400">
            <Trash2 size={15} />
          </IconButton>
        </div>
      </div>
    </article>
  )
}

export const NoteCard = memo(NoteCardBase)
