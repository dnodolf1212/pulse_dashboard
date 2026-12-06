import { useState } from 'react'
import type { TimeRange } from '../types/metrics'
import DashboardHeader from '../components/DashboardHeader'
import MetricCard from '../components/MetricCard'
import CpuChart from '../components/CpuChart'
import { useMetrics } from '../hooks/useMetrics'
import MemoryChart from '../components/MemoryChart'
import NetworkChart from '../components/NetworkChart'


function Dashboard() {

    const { metrics, isPaused, togglePause } = useMetrics()
    const [timeRange, setTimeRange] = useState<TimeRange>('15m')

  return (
    <div className="dashboard">
      <DashboardHeader isPaused={isPaused} onTogglePause={togglePause} />

      <main className="dashboard-main" id="overview">
        <section className="page-heading">
          <div>
            <p className="eyebrow">SYSTEM OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="page-description">
              Monitor your infrastructure performance in real time.
            </p>
          </div>

          <div className="time-selector">
            <button
                className={timeRange === '1m' ? 'selected' : ''}
                onClick={() => setTimeRange('1m')}
            >
                1m
            </button>

            <button
                className={timeRange === '5m' ? 'selected' : ''}
                onClick={() => setTimeRange('5m')}
            >
                5m
            </button>

            <button
                className={timeRange === '15m' ? 'selected' : ''}
                onClick={() => setTimeRange('15m')}
            >
                15m
            </button>
</div>
        </section>

        <section className="metrics-grid" id="metrics">
          <MetricCard
            title="CPU UTILIZATION"
            value={metrics ? metrics.cpu.usage.toFixed(1) : "-"}
            unit="%"
            change={metrics ? 'LIVE' : 'Waiting...'}
            color="purple"
          />
          <MetricCard
            title="MEMORY USAGE"
            value={metrics ? metrics.memory.usage.toFixed(1) : "-"}
            unit="%"
            change={metrics ? 'LIVE' : 'Waiting...'}
            color="blue"
            positive={false}
          />
          <MetricCard
            title="NETWORK TRAFFIC"
            value={metrics ? metrics.network.inbound.toFixed(1) : "-"}
            unit=" GB/s"
            change={metrics ? 'LIVE' : 'Waiting...'}
            color="green"
          />
          <MetricCard
            title="RESPONSE TIME"
            value="124"
            unit=" ms"
            change="↓ 12.3%"
            color="orange"
          />
        </section>

        <section className="panel-grid">
          <article className="dashboard-panel performance-panel">
            <div className="panel-heading">
              <div>
                <h2>System performance</h2>
                <p>Resource utilization over time</p>
              </div>
              <span className="panel-tag">LIVE CPU</span>
            </div>

            <CpuChart metrics={metrics} timeRange={timeRange} />
          </article>

          <article className="dashboard-panel">
            <div className="panel-heading">
                <div>
                    <h2>Memory utilization</h2>
                    <p>Live memory usage</p>
                </div>
                <span className="panel-tag">LIVE MEMORY</span>
            </div>

            <MemoryChart metrics={metrics} timeRange={timeRange} />
         </article>

         <article className="dashboard-panel">
            <div className="panel-heading">
                <div>
                <h2>Network throughput</h2>
                <p>Live inbound and outbound traffic</p>
                </div>
                <span className="panel-tag">LIVE NETWORK</span>
            </div>

            <NetworkChart metrics={metrics} timeRange={timeRange} />
         </article>
        </section>

        <section className="dashboard-panel events-panel" id="events">
          <div className="panel-heading">
            <div>
              <h2>Recent events</h2>
              <p>Latest system activity</p>
            </div>
            <span className="event-count">3 EVENTS</span>
          </div>

          <div className="event-row">
            <span className="event-dot success" />
            <div className="event-details">
              <strong>System health check passed</strong>
              <span>All monitored services are responding normally.</span>
            </div>
            <time>2 min ago</time>
          </div>

          <div className="event-row">
            <span className="event-dot warning" />
            <div className="event-details">
              <strong>Memory usage increased</strong>
              <span>Memory utilization crossed the 65% threshold.</span>
            </div>
            <time>8 min ago</time>
          </div>

          <div className="event-row">
            <span className="event-dot success" />
            <div className="event-details">
              <strong>Network connection restored</strong>
              <span>Primary network interface is operating normally.</span>
            </div>
            <time>14 min ago</time>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>Pulse Dashboard <span className="footer-version">v0.1.0</span></span>
          <span>Monitoring interface · Sample data</span>
        </footer>
      </main>
    </div>
  )
}

export default Dashboard