
function DashboardHeader() {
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
        All systems operational
      </div>
    </header>
  )
};

export default DashboardHeader
