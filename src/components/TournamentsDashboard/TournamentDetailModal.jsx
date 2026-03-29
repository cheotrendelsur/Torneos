import { useEffect } from 'react'
import InfoTab        from './Tabs/InfoTab'
import SolicitudesTab from './Tabs/SolicitudesTab'
import ProgresoTab    from './Tabs/ProgresoTab'

const TABS = [
  { id: 'info',        label: 'Info' },
  { id: 'solicitudes', label: 'Solicitudes' },
  { id: 'progreso',    label: 'Progreso' },
]

export default function TournamentDetailModal({
  tournament,
  currentTab,
  onTabChange,
  onClose,
  onUpdate,
}) {
  useEffect(() => {
    document.body.classList.add('modal-open')
    return () => document.body.classList.remove('modal-open')
  }, [])

  if (!tournament) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-base-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full sm:max-w-lg bg-surface-900 rounded-t-3xl sm:rounded-3xl
                      border border-border-default shadow-card
                      flex flex-col max-h-[90vh] sm:max-h-[85vh]">

        {/* Drag handle — mobile only */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden flex-shrink-0">
          <div className="w-10 h-1 bg-border-strong rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between px-4 pt-4 pb-3 flex-shrink-0">
          <div className="flex-1 min-w-0 pr-3">
            <h2 className="text-ink-primary text-base font-semibold leading-snug truncate">
              {tournament.name}
            </h2>
            <p className="text-ink-muted text-xs mt-0.5 truncate">
              {tournament.location ?? 'Sin ubicación'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-surface-800 border border-border-default
                       flex items-center justify-center text-ink-muted
                       hover:text-ink-primary hover:border-border-strong
                       transition-all duration-200 flex-shrink-0"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}
              className="w-3.5 h-3.5" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13"/>
            </svg>
          </button>
        </div>

        {/* Tab switcher */}
        <div className="px-4 pb-3 flex-shrink-0">
          <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-200
                  ${currentTab === tab.id
                    ? 'bg-neon-300 text-base-950'
                    : 'text-ink-muted hover:text-ink-secondary'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border-default mx-4 flex-shrink-0" />

        {/* Scrollable tab content */}
        <div className="flex-1 overflow-y-auto">
          {currentTab === 'info' && (
            <InfoTab tournament={tournament} onUpdate={onUpdate} />
          )}
          {currentTab === 'solicitudes' && (
            <SolicitudesTab tournament={tournament} />
          )}
          {currentTab === 'progreso' && (
            <ProgresoTab tournament={tournament} />
          )}
        </div>
      </div>
    </div>
  )
}
