
import { useEffect, useRef } from 'react'
import uPlot from 'uplot'
import 'uplot/dist/uPlot.min.css'

import type { SystemMetrics } from '../types/metrics'

interface CpuChartProps {
  metrics: SystemMetrics | null
}

const MAX_DATA_POINTS = 60
const CHART_HEIGHT = 220

function CpuChart({ metrics }: CpuChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<uPlot | null>(null)

  const timestampsRef = useRef<number[]>([])
  const cpuValuesRef = useRef<number[]>([])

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
            label: 'CPU Usage',
            stroke: '#8b5cf6',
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
    label: 'CPU Usage (%)',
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

  // Add each incoming CPU measurement to the chart.
  useEffect(() => {
    if (!metrics || !chartRef.current) return

    timestampsRef.current.push(metrics.timestamp / 1000)
    cpuValuesRef.current.push(metrics.cpu.usage)

    // Retain only the most recent 60 measurements.
    if (timestampsRef.current.length > MAX_DATA_POINTS) {
      timestampsRef.current.shift()
      cpuValuesRef.current.shift()
    }

    chartRef.current.setData([
      timestampsRef.current,
      cpuValuesRef.current
    ])
  }, [metrics])

  return (
    <div
      ref={containerRef}
      className="cpu-chart-container"
      style={{
        width: '100%',
        minWidth: 0,
        height: CHART_HEIGHT
      }}
      role="img"
      aria-label="Live CPU utilization chart"
    />
  )
}

export default CpuChart

