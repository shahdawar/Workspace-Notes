import { cn } from '../../utils/cn'

export function Input({ className, error, ...props }) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-4 focus:ring-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-600 dark:focus:ring-zinc-800/70',
        error && 'border-red-400 focus:border-red-400 focus:ring-red-100 dark:border-red-500',
        className,
      )}
      {...props}
    />
  )
}
