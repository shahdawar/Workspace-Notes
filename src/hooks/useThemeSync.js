import { useEffect } from 'react'
import { useAppStore } from '../app/store/useAppStore'

export function useThemeSync() {
  const theme = useAppStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
}
