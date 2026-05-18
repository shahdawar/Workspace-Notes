import { Toaster } from 'react-hot-toast'

export function AppProviders({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2400,
          className:
            'dark:!bg-zinc-900 dark:!text-zinc-100 dark:!border dark:!border-zinc-800',
        }}
      />
    </>
  )
}
