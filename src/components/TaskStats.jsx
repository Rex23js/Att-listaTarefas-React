const statsConfig = [
  { label: 'Total', color: '#f97316', valueKey: 'total' },
  { label: 'Concluidas', color: '#16a34a', valueKey: 'completed' },
  { label: 'Pendentes', color: '#0284c7', valueKey: 'pending' },
]

export function TaskStats({ completed, pending, total }) {
  const stats = { total, completed, pending }

  return (
    <section className="stats-grid" aria-label="Resumo das tarefas">
      {statsConfig.map((stat) => (
        <article
          key={stat.label}
          className="stat-card"
          style={{ '--stat-color': stat.color }}
        >
          <span>{stat.label}</span>
          <strong>{stats[stat.valueKey]}</strong>
        </article>
      ))}
    </section>
  )
}
