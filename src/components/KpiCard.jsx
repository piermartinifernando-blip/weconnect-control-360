// Tarjeta de KPI con valor, variación y descripción
import { varColor, varArrow, fmtPct } from '../lib/formatters'

export default function KpiCard({ label, value, subtitle, variation, icon, color = 'text-wc-accent' }) {
  return (
    <div className="bg-wc-surface border border-wc-border rounded-xl p-5 hover:border-wc-accent/30 transition-colors">
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-lg">{icon}</span>}
        <span className="text-xs font-medium text-wc-text2 uppercase tracking-wider">{label}</span>
      </div>
      <div className={`text-2xl font-bold ${color} font-mono`}>{value}</div>
      <div className="flex items-center justify-between mt-2">
        {subtitle && <span className="text-xs text-wc-text2">{subtitle}</span>}
        {variation != null && (
          <span className={`text-xs font-mono font-medium ${varColor(variation)}`}>
            {varArrow(variation)} {fmtPct(Math.abs(variation))}
          </span>
        )}
      </div>
    </div>
  )
}
