import { Moon, Plus, Sun } from 'lucide-react'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'
import { Sidebar } from './Sidebar'
import { SearchBar } from '../notes/SearchBar'
import { useAppStore } from '../../app/store/useAppStore'
import { useThemeSync } from '../../hooks/useThemeSync'

export function AppShell({ children, onCreateNote }) {
  useThemeSync()
  const theme = useAppStore((state) => state.theme)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px]">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-100/85 px-4 py-3 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80 sm:px-6">
            <div className="flex items-center gap-3">
              <SearchBar />
              <IconButton label="Toggle theme" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </IconButton>
              <Button onClick={onCreateNote}>
                <Plus size={17} />
                <span className="hidden sm:inline">New note</span>
              </Button>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  )
}
