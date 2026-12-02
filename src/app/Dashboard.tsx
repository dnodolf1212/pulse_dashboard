import DashboardHeader from '../components/DashboardHeader'
import MetricCard from '../components/MetricCard'
import { useMetrics } from '../hooks/useMetrics'


function Dashboard() {

    const metrics = useMetrics()

  return (
    <div className="dashboard">
      <DashboardHeader />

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
            <span className="selected">Last 15 minutes</span>
            <span>Last hour</span>
            <span>24 hours</span>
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
              <span className="panel-tag">Sample Data</span>
            </div>

            <div className="chart-placeholder">
              <div className="chart-y-labels">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span>25%</span>
                <span>0%</span>
              </div>

              <div className="chart-area">
                {[1, 2, 3, 4].map((line) => (
                  <div className="chart-gridline" key={line} />
                ))}

                <svg
                  className="chart-lines"
                  viewBox="0 0 600 180"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Illustrative CPU and memory utilization trends"
                >
                  <polyline
                    className="cpu-line"
                    points="0,110 40,95 80,105 120,65 160,80 200,55 240,75 280,45 320,65 360,35 400,60 440,45 480,70 520,40 560,55 600,30"
                  />
                  <polyline
                    className="memory-line"
                    points="0,135 40,130 80,125 120,130 160,115 200,120 240,110 280,115 320,105 360,110 400,100 440,105 480,95 520,100 560,90 600,95"
                  />
                </svg>
              </div>
            </div>

            <div className="chart-legend">
              <span><i className="legend-dot cpu" /> CPU</span>
              <span><i className="legend-dot memory" /> Memory</span>
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h2>Resource allocation</h2>
                <p>Current system resources</p>
              </div>
            </div>

            <div className="resource-list">
              <div className="resource-item">
                <div className="resource-label">
                  <span>CPU</span>
                  <strong>
                    {metrics ? `${metrics.cpu.usage.toFixed(1)}%` : '-'}
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill purple-fill" 
                  style={{ width: `${metrics?.cpu.usage ?? 0}%` }} />
                </div>
              </div>

              <div className="resource-item">
                <div className="resource-label">
                  <span>Memory</span>
                  <strong>
                     {metrics ? `${metrics.memory.usage.toFixed(1)}%` : '—'}
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill blue-fill" style={{ width: `${metrics?.memory.usage ?? 0}%` }} />
                </div>
              </div>

              <div className="resource-item">
                <div className="resource-label">
                  <span>Storage</span>
                  <strong>31.2%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill green-fill" style={{ width: '31.2%' }} />
                </div>
              </div>

              <div className="resource-item">
                <div className="resource-label">
                  <span>Network</span>
                  <strong>56.7%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill orange-fill" style={{ width: '56.7%' }} />
                </div>
              </div>
            </div>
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