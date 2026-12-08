import { useEffect, useState } from 'react'
import type { SystemMetrics } from '../types/metrics'
import {
  metrics$,
  setMetricsPaused,
} from '../services/metricsStream'

export function useMetrics() {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const subscription = metrics$.subscribe({
      next: (newMetrics) => {
        setMetrics(newMetrics)
      },
      error: (error) => {
        console.error('Metrics stream error:', error)
      },
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const togglePause = () => {
    const nextPaused = !isPaused

    setIsPaused(nextPaused)
    setMetricsPaused(nextPaused)
  }

  return {
    metrics,
    isPaused,
    togglePause,
  }
}