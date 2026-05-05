// Banner de alerta — niveles: critico, warning, info
import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

const STYLES = {
  critico: { bg: 'bg-red-500/10 border-red-500/30', icon: <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />, title: 'text-red-400' },
  warning: { bg: 'bg-amber-500/10 border-amber-500/30', icon: <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />, title: 'text-amber-400' },
  info: { bg: 'bg-cyan-500/10 border-cyan-500/30', icon: <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />, title: 'text-cyan-400' },
}

export default function AlertBanner({ tipo = 'info', titulo, detalle }) {
  const s = STYLES[tipo] || STYLES.info
  return (
    <div className={`${s.bg} border rounded-lg px-4 py-3 flex gap-3`}>
      {s.icon}
      <div>
        <div className={`text-sm font-semibold ${s.title}`}>{titulo}</div>
        {detalle && <div className="text-xs text-wc-text2 mt-1">{detalle}</div>}
      </div>
    </div>
  )
}
