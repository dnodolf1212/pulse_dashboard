type DashboardHeaderProps = {
  isPaused: boolean
  onTogglePause: () => void
}

function DashboardHeader({
  isPaused,
  onTogglePause,
}: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="brand">
        <div className="brand-mark">P</div>
        <span>
          pulse<span className="brand-light">.</span>
        </span>
      </div>

      <nav className="header-nav">
        <a className="active" href="#overview">Overview</a>
        <a href="#metrics">Metrics</a>
        <a href="#events">Events</a>
      </nav>

      <div className="system-status">
        <span className="status-dot" />
        {isPaused ? 'Monitoring paused' : 'All systems operational'}
      </div>

      <button
        className="monitoring-toggle"
        onClick={onTogglePause}
      >
        {isPaused ? 'Resume monitoring' : 'Pause monitoring'}
      </button>
    </header>
  )
}

export default DashboardHeader