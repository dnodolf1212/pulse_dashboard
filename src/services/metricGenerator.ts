
import type { SystemMetrics } from '../types/metrics'

const TOTAL_MEMORY = 16

function fluctuate(
  current: number,
  amount: number,
  minimum: number,
  maximum: number
): number {
  const change = (Math.random() - 0.5) * amount

  return Math.min(
    maximum,
    Math.max(minimum, current + change)
  )
}

export function createMetricGenerator(): () => SystemMetrics {
  let cpuUsage = 42.8
  let memoryUsed = 10.9
  let inbound = 125.4
  let outbound = 42.6

  return () => {
    cpuUsage = fluctuate(cpuUsage, 8, 5, 95)

    memoryUsed = fluctuate(
      memoryUsed,
      0.3,
      2,
      TOTAL_MEMORY
    )

    inbound = fluctuate(inbound, 30, 5, 500)
    outbound = fluctuate(outbound, 15, 2, 250)

    return {
      timestamp: Date.now(),

      cpu: {
        usage: Number(cpuUsage.toFixed(1))
      },

      memory: {
        used: Number(memoryUsed.toFixed(1)),
        total: TOTAL_MEMORY,
        usage: Number(
          ((memoryUsed / TOTAL_MEMORY) * 100).toFixed(1)
        )
      },

      network: {
        inbound: Number(inbound.toFixed(1)),
        outbound: Number(outbound.toFixed(1))
      }
    }
  }
}
