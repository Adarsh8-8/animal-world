const statuses = [
  { name: 'Your Story', avatar: '🦊', own: true },
  { name: 'Maya', avatar: '🐼' },
  { name: 'Arjun', avatar: '🐯' },
  { name: 'Zoe', avatar: '🦜' },
  { name: 'Lina', avatar: '🐋' },
  { name: 'Noah', avatar: '🦌' },
]

export function StatusRow() {
  return (
    <section className="status-row" aria-label="Status stories">
      {statuses.map((status) => (
        <button className="status-item" key={status.name} type="button" aria-label={status.name}>
          <span className="status-avatar">{status.avatar}{status.own ? <i aria-hidden="true">+</i> : null}</span>
          <span>{status.name}</span>
        </button>
      ))}
    </section>
  )
}
