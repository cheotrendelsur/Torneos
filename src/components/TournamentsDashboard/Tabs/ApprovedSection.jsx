const FILTERS = [
  { id: 'all',      label: 'Todas' },
  { id: 'approved', label: 'Admitidas' },
  { id: 'rejected', label: 'Rechazadas' },
]

function DecidedRow({ registration }) {
  const isApproved   = registration.status === 'approved'
  const categoryName = registration.categories?.name ?? '—'

  return (
    <div className="flex items-center justify-between gap-3 py-3
                    border-b border-border-subtle last:border-0">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className={`w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-bold
          ${isApproved ? 'bg-neon-300/15 text-neon-300' : 'bg-red-950/60 text-red-400'}`}>
          {isApproved ? '✓' : '✗'}
        </span>
        <div className="min-w-0">
          <p className="text-ink-primary text-xs font-medium truncate">{registration.team_name}</p>
          <p className="text-ink-muted text-[11px] truncate">Cat: {categoryName}</p>
        </div>
      </div>
      <span className={`flex-shrink-0 text-[11px] font-medium
        ${isApproved ? 'text-neon-300' : 'text-red-400'}`}>
        {isApproved ? 'Admitida' : 'Rechazada'}
      </span>
    </div>
  )
}

function EmptyState({ filter }) {
  const text = filter === 'approved' ? 'No hay solicitudes admitidas.'
    : filter === 'rejected' ? 'No hay solicitudes rechazadas.'
    : 'Las solicitudes procesadas aparecerán aquí.'

  return (
    <div className="flex items-center justify-center py-6">
      <p className="text-ink-muted text-xs text-center">{text}</p>
    </div>
  )
}

export default function ApprovedSection({ registrations, loading, filter, onFilterChange }) {
  const filtered = filter === 'all'
    ? registrations
    : registrations.filter(r => r.status === filter)

  return (
    <section className="space-y-3">
      <h3 className="text-ink-primary text-xs font-semibold uppercase tracking-widest">
        Admitidas / Rechazadas
      </h3>

      {/* Filter pills */}
      <div className="flex gap-1.5">
        {FILTERS.map(f => (
          <button
            key={f.id}
            type="button"
            onClick={() => onFilterChange(f.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-150
              ${filter === f.id
                ? 'bg-surface-800 border border-border-strong text-ink-primary'
                : 'bg-transparent border border-border-default text-ink-muted hover:text-ink-secondary'
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-1 animate-pulse">
          {[1,2,3].map(i => (
            <div key={i} className="h-10 bg-surface-800 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="bg-surface-800 border border-border-default rounded-2xl px-4">
          {filtered.map(r => <DecidedRow key={r.id} registration={r} />)}
        </div>
      )}
    </section>
  )
}
