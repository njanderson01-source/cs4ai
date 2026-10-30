import { useCallback, useEffect, useState } from 'react'
import { loadProgress, saveProgress } from '@/lib/progress'
import type { ProgressState } from '@/types/learning'

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    const failed = !saveProgress(progress)
    const timer = window.setTimeout(() => setSaveFailed(failed), 0)
    return () => window.clearTimeout(timer)
  }, [progress])

  const updateProgress = useCallback((updater: (current: ProgressState) => ProgressState) => {
    setProgress((current) => ({
      ...updater(current),
      updatedAt: new Date().toISOString(),
    }))
  }, [])

  const replaceProgress = useCallback((next: ProgressState) => {
    setProgress({ ...next, updatedAt: new Date().toISOString() })
  }, [])

  return { progress, updateProgress, replaceProgress, saveFailed }
}
