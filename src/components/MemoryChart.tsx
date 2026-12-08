
import { useEffect, useRef } from 'react'
import uPlot from 'uplot'
import 'uplot/dist/uPlot.min.css'

import type { SystemMetrics, TimeRange } from '../types/metrics'

interface MemoryChartProps {
  metrics: SystemMetrics | null
  timeRange: TimeRange
}

const MAX_DATA_POINTS = 900
const CHART_HEIGHT = 220

function MemoryChart({ metrics, timeRange }: MemoryChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<uPlot | null>(null)

  const timestampsRef = useRef<number[]>([])
  const memoryValuesRef = useRef<number[]>([])

  // Initialize the uPlot chart.
  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    const chart = new uPlot(
      {
        width: Math.max(container.clientWidth, 300),
        height: CHART_HEIGHT,

        scales: {
          x: {
            time: true
          },
          y: {
            range: [0, 100]
          }
        },

        series: [
          {},
          {
            label: 'Memory Usage',
            stroke: '#3b82f6',
            width: 2
          }
        ],

        axes: [
          {
            stroke: '#94a3b8',
            grid: {
              stroke: 'rgba(148, 163, 184, 0.12)',
              width: 1
            },
            ticks: {
              stroke: 'rgba(148, 163, 184, 0.25)',
              width: 1
            }
          },
          {
            label: 'Memory Usage (%)',
            size: 50,
            stroke: '#94a3b8',
            grid: {
              stroke: 'rgba(148, 163, 184, 0.12)',
              width: 1
            },
            ticks: {
              stroke: 'rgba(148, 163, 184, 0.25)',
              width: 1
            }
          }
        ],

        legend: {
          show: false
        }
      },
      [[], []],
      container
    )

    chartRef.current = chart

    // Keep the chart responsive to container resizing.
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry || !chartRef.current) return

      chartRef.current.setSize({
        width: Math.max(entry.contentRect.width, 300),
        height: CHART_HEIGHT
      })
    })

    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      chart.destroy()
      chartRef.current = null
    }
  }, [])

  // Record each incoming memory measurement once.
useEffect(() => {
  if (!metrics) return

  timestampsRef.current.push(metrics.timestamp / 1000)
  memoryValuesRef.current.push(metrics.memory.usage)

  // Retain up to 15 minutes of measurements.
  if (timestampsRef.current.length > MAX_DATA_POINTS) {
    timestampsRef.current.shift()
    memoryValuesRef.current.shift()
  }
}, [metrics])

// Update the visible chart when metrics or time range changes.
useEffect(() => {
  if (!chartRef.current || timestampsRef.current.length === 0) return

  const rangeInSeconds = {
    '1m': 60,
    '5m': 300,
    '15m': 900,
  }[timeRange]

  const latestTimestamp =
    timestampsRef.current[timestampsRef.current.length - 1]

  const cutoffTimestamp = latestTimestamp - rangeInSeconds

  const startIndex = timestampsRef.current.findIndex(
    (timestamp) => timestamp >= cutoffTimestamp
  )

  const safeStartIndex = startIndex === -1 ? 0 : startIndex

  chartRef.current.setData([
    timestampsRef.current.slice(safeStartIndex),
    memoryValuesRef.current.slice(safeStartIndex),
  ])
}, [metrics, timeRange])


  return (
    <div
      ref={containerRef}
      className="memory-chart-container"
      style={{
        width: '100%',
        minWidth: 0,
        height: CHART_HEIGHT
      }}
      role="img"
      aria-label="Live memory utilization chart"
    />
  )
}

export default MemoryChart
