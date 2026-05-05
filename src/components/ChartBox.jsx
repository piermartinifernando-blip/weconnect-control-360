// Wrapper de gráfico con título y colores WeConnect

export default function ChartBox({ title, subtitle, children, className = '' }) {
  return (
    <div className={`bg-wc-surface border border-wc-border rounded-xl p-5 ${className}`}>
      {title && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-wc-text">{title}</h3>
          {subtitle && <p className="text-xs text-wc-text2 mt-0.5">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  )
}

// Colores para Recharts
export const CHART_COLORS = {
  accent: '#8b5cf6', accent2: '#a78bfa', green: '#10b981',
  red: '#ef4444', amber: '#f59e0b', cyan: '#06b6d4',
  pink: '#ec4899', blue: '#3b82f6', surface: '#1a1a26',
  border: '#2a2a3a', text: '#8888a0',
}

// Tooltip personalizado
export function WcTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-wc-surface2 border border-wc-border rounded-lg px-3 py-2 shadow-xl">
      <div className="text-xs text-wc-text2 mb-1">{label}</div>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-wc-text2">{entry.name}:</span>
          <span className="text-wc-text font-mono font-medium">
            {formatter ? formatter(entry.value) : entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}
