import { useEffect } from 'react'
import { useNotesStore } from '../store/useNotesStore'

export function useNotesController() {
  const initialize = useNotesStore((state) => state.initialize)

  useEffect(() => {
    initialize()
  }, [initialize])
}
