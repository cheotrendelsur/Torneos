function barColor(pct) {
  if (pct >= 100) return 'bg-neon-300'
  if (pct >= 50)  return 'bg-yellow-400'
  return 'bg-red-500'
}

function textColor(pct) {
  if (pct >= 100) return 'text-neon-300'
  if (pct >= 50)  return 'text-yellow-400'
  return 'text-red-400'
}

function dotColor(pct) {
  if (pct >= 100) return 'bg-neon-300'
  if (pct >= 50)  return 'bg-yellow-400'
  return 'bg-red-500'
}

export default function CategoryProgressCard({ categoryName, approved, max }) {
  const safePct  = max > 0 ? Math.min(Math.round((approved / max) * 100), 100) : 0
  const isFull   = approved >= max && max > 0
  const bar      = barColor(safePct)
  const txt      = textColor(safePct)
  const dot      = dotColor(safePct)

  return (
    <div className="bg-surface-800 border border-border-default rounded-2xl p-4 space-y-3">
      {/* Header: name + counter */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-ink-primary text-sm font-semibold truncate">{categoryName}</span>
        <span className={`text-sm font-semibold tabular-nums flex-shrink-0 ${txt}`}>
          {approved}/{max}
        </span>
      </div>

      {/* Progress bar + percentage */}
      <div className="flex items-center gap-2.5">
        <div className="flex-1 h-3 bg-surface-900 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${bar}`}
            style={{ width: `${safePct}%` }}
          />
        </div>
        <span className={`text-[11px] font-semibold tabular-nums w-9 text-right flex-shrink-0 ${txt}`}>
          {safePct}%
        </span>
      </div>

      {/* Status row */}
      <div className="flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
        {isFull ? (
          <span className="text-neon-300 text-xs font-medium uppercase tracking-wider">
            Llena ✓
          </span>
        ) : (
          <span className={`text-xs font-medium uppercase tracking-wider ${txt}`}>
            Abierta
          </span>
        )}
      </div>
    </div>
  )
}
