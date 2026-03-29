import RegistrationRequestCard from './RegistrationRequestCard'

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2].map(i => (
        <div key={i} className="bg-surface-800 border border-border-default rounded-2xl p-4 space-y-3 animate-pulse">
          <div className="h-3.5 bg-surface-900 rounded-full w-3/5" />
          <div className="h-3 bg-surface-900 rounded-full w-2/5" />
          <div className="flex gap-2 pt-1">
            <div className="flex-1 h-9 bg-surface-900 rounded-xl" />
            <div className="flex-1 h-9 bg-surface-900 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-8 gap-2
                    bg-surface-800 border border-border-default rounded-xl">
      <p className="text-ink-muted text-xs text-center leading-relaxed">
        No hay solicitudes pendientes.
      </p>
    </div>
  )
}

export default function RequestsSection({ registrations, loading, actingId, fullCategoryIds = new Set(), onApprove, onReject }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="text-ink-primary text-xs font-semibold uppercase tracking-widest">
          Solicitudes nuevas
        </h3>
        {!loading && (
          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5
                            rounded-full bg-surface-800 border border-border-default
                            text-ink-muted text-[10px] font-medium tabular-nums">
            {registrations.length}
          </span>
        )}
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : registrations.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-3">
          {registrations.map(r => (
            <RegistrationRequestCard
              key={r.id}
              registration={r}
              onApprove={onApprove}
              onReject={onReject}
              acting={actingId === r.id}
              isCategoryFull={fullCategoryIds.has(r.category_id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
