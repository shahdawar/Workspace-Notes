import { FilePlus2 } from 'lucide-react'
import { Button } from '../../../components/ui/Button'

export function EmptyState({ onCreateNote }) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
        <FilePlus2 size={22} />
      </div>
      <h2 className="text-lg font-semibold">No notes found</h2>
      <p className="mt-2 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
        Create a note or clear your search and tag filters to bring the board back into view.
      </p>
      <Button onClick={onCreateNote} className="mt-5">Create note</Button>
    </div>
  )
}
