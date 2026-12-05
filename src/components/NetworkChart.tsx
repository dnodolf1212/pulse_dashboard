
import { useEffect, useRef } from 'react'
import uPlot from 'uplot'
import 'uplot/dist/uPlot.min.css'
import type { SystemMetrics } from '../types/metrics'

interface NetworkChartProps {
  metrics: SystemMetrics | null
}

const MAX_DATA_POINTS = 60
const CHART_HEIGHT = 220

function NetworkChart({ metrics }: NetworkChartProps) {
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

  useEffect(() => {
    if (!metrics || !chartRef.current) return

    timestampsRef.current.push(metrics.timestamp / 1000)
    inboundRef.current.push(metrics.network.inbound)
    outboundRef.current.push(metrics.network.outbound)

    if (timestampsRef.current.length > MAX_DATA_POINTS) {
      timestampsRef.current.shift()
      inboundRef.current.shift()
      outboundRef.current.shift()
    }

    const chartData: uPlot.AlignedData = [
      timestampsRef.current,
      inboundRef.current,
      outboundRef.current,
    ]

    chartRef.current.setData(chartData)
  }, [metrics])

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
