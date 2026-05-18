import { create } from 'zustand'
import { STORAGE_KEYS } from '../../constants/storage'
import { localStorageService } from '../../services/localStorageService'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light'

  return (
    localStorageService.get(STORAGE_KEYS.theme, null) ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  )
}

export const useAppStore = create((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const theme = state.theme === 'dark' ? 'light' : 'dark'
      localStorageService.set(STORAGE_KEYS.theme, theme)
      document.documentElement.classList.toggle('dark', theme === 'dark')
      return { theme }
    }),
}))
