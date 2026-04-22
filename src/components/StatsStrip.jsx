export default function StatsStrip({ items }) {
  return (
    <div className="stats-strip">
      {items.map((item) => (
        <div key={item.label} className="stat-card">
          <div className="stat-card__value">{item.value}</div>
          <div className="stat-card__label">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
