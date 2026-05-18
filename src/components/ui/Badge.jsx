import { cn } from '../../utils/cn'

export function Badge({ className, active, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex min-h-7 items-center rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300',
        active && 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950',
        className,
      )}
      {...props}
    />
  )
}
