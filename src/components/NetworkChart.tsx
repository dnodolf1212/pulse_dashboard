
import { useEffect, useRef } from 'react'
import uPlot from 'uplot'
import 'uplot/dist/uPlot.min.css'
import type { SystemMetrics, TimeRange } from '../types/metrics'

interface NetworkChartProps {
  metrics: SystemMetrics | null
  timeRange: TimeRange
}

const MAX_DATA_POINTS = 900
const CHART_HEIGHT = 220

function NetworkChart({ metrics, timeRange }: NetworkChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<uPlot | null>(null)

  const timestampsRef = useRef<number[]>([])
  const inboundRef = useRef<number[]>([])
  const outboundRef = useRef<number[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const initialData: uPlot.AlignedData = [[], [], []]

    const options: uPlot.Options = {
      width: containerRef.current.clientWidth,
      height: CHART_HEIGHT,

      scales: {
        x: {
          time: true,
        },
      },

      series: [
        {},
        {
          label: 'Inbound',
          stroke: '#10b981',
          width: 2,
        },
        {
          label: 'Outbound',
          stroke: '#f59e0b',
          width: 2,
        },
      ],

      axes: [
        {
          stroke: '#94a3b8',
          grid: {
            stroke: '#e2e8f0',
            width: 1,
          },
        },
        {
          stroke: '#94a3b8',
          grid: {
            stroke: '#e2e8f0',
            width: 1,
          },
        },
      ],

      legend: {
        show: true,
        live: true,
      },
    }

    const chart = new uPlot(
      options,
      initialData,
      containerRef.current
    )

    chartRef.current = chart

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry || !chartRef.current) return

      chartRef.current.setSize({
        width: Math.max(1, entry.contentRect.width),
        height: CHART_HEIGHT,
      })
    })

    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
      chart.destroy()
      chartRef.current = null
    }
  }, [])

 // Record each incoming network measurement once.
useEffect(() => {
  if (!metrics) return

  timestampsRef.current.push(metrics.timestamp / 1000)
  inboundRef.current.push(metrics.network.inbound)
  outboundRef.current.push(metrics.network.outbound)

  // Retain up to 15 minutes of measurements.
  if (timestampsRef.current.length > MAX_DATA_POINTS) {
    timestampsRef.current.shift()
    inboundRef.current.shift()
    outboundRef.current.shift()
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
    inboundRef.current.slice(safeStartIndex),
    outboundRef.current.slice(safeStartIndex),
  ])
}, [metrics, timeRange])

  return (
    <div
      ref={containerRef}
      className="network-chart-container"
      style={{
        width: '100%',
        minWidth: 0,
        height: CHART_HEIGHT,
      }}
      role="img"
      aria-label="Live inbound and outbound network traffic chart"
    />
  )
}

export default NetworkChart
