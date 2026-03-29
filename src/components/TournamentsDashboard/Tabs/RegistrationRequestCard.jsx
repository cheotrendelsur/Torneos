const MONTHS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export default function RegistrationRequestCard({ registration, onApprove, onReject, acting, isCategoryFull }) {
  const categoryName = registration.categories?.name ?? '—'

  return (
    <div className="bg-surface-800 border border-border-default rounded-2xl p-4 space-y-3">
      {/* Team info */}
      <div className="space-y-1">
        <p className="text-ink-primary text-sm font-semibold leading-snug">
          {registration.team_name}
        </p>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-ink-muted text-xs">
            <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 flex-shrink-0">
              <path d="M7 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2 12c0-2.76 2.24-4.5 5-4.5s5 1.74 5 4.5"
                stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            {categoryName}
          </span>
          <span className="inline-flex items-center gap-1 text-ink-muted text-xs">
            <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 flex-shrink-0">
              <rect x="1" y="2.5" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M4.5 1v3M9.5 1v3M1 6h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            {formatDate(registration.requested_at)}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      {isCategoryFull && (
        <p className="text-[11px] text-yellow-400 font-medium">
          Categoría llena — no se aceptan más participantes.
        </p>
      )}
      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={() => onApprove(registration)}
          disabled={acting || isCategoryFull}
          className="flex-1 py-2.5 rounded-xl text-xs font-semibold
                     bg-neon-300/10 border border-neon-300/30 text-neon-300
                     hover:bg-neon-300/20 hover:border-neon-300/50
                     disabled:opacity-40 disabled:cursor-not-allowed
                     active:scale-[0.98] transition-all duration-150"
        >
          {acting ? '…' : 'Admitir'}
        </button>
        <button
          type="button"
          onClick={() => onReject(registration)}
          disabled={acting}
          className="flex-1 py-2.5 rounded-xl text-xs font-semibold
                     bg-surface-900 border border-border-default text-ink-muted
                     hover:border-red-900/60 hover:text-red-400 hover:bg-red-950/30
                     disabled:opacity-40 disabled:cursor-not-allowed
                     active:scale-[0.98] transition-all duration-150"
        >
          {acting ? '…' : 'Rechazar'}
        </button>
      </div>
    </div>
  )
}
