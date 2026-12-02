interface MetricCardProps {
  title: string
  value: string
  unit: string
  change: string
  positive?: boolean
  color: string
}

function MetricCard({
  title,
  value,
  unit,
  change,
  positive = true,
  color,
}: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-card-top">
        <span className="metric-title">{title}</span>
        <span className={`metric-indicator ${color}`} />
      </div>

      <div className="metric-value">
        {value}
        <span>{unit}</span>
      </div>

      <div className="metric-footer">
        <span className={positive ? 'change-positive' : 'change-negative'}>
          {change}
        </span>
        <span className="metric-period">vs. previous hour</span>
      </div>
    </article>
  )
}

export default MetricCard