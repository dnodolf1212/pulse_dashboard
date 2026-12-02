
import { useEffect, useState } from 'react'
import type { SystemMetrics } from '../types/metrics'
import { metrics$ } from '../services/metricsStream'

export function useMetrics() {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null)

  useEffect(() => {
    const subscription = metrics$.subscribe({
      next: (newMetrics) => {
        setMetrics(newMetrics)
      },
      error: (error) => {
        console.error('Metrics stream error:', error)
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return metrics
}
