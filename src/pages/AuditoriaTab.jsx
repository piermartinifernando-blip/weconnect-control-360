// Tab Auditoría — estado de datos, pendientes, calidad
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import KpiCard from '../components/KpiCard'
import ChartBox from '../components/ChartBox'
import AlertBanner from '../components/AlertBanner'
import { fmtNum } from '../lib/formatters'

// Datos de auditoría basados en análisis real de la Matriz v2
const AD = { total: 1312, sinClasificar: 680, clasificados: 632, sinEmpresa: 1312, sinCentroCosto: 1280, duplicados: 45 }

export default function AuditoriaTab() {
  const pct = ((AD.clasificados / AD.total) * 100).toFixed(0)

  return (
    <div className="space-y-6 animate-fade-up">
      <AlertBanner tipo="critico" titulo="100% de registros sin empresa operativa" detalle="Impide separar gastos ISP vs grupo. Afecta P&L y break-even." />
      <AlertBanner tipo="warning" titulo="Todos los registros: Estimado / Fuera de sistema" detalle="Sin fecha de pago confirmada ni registro en Xubio." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard icon="📊" label="Registros" value={fmtNum(AD.total)} subtitle="Con fecha válida" color="text-wc-accent" />
        <KpiCard icon="✅" label="Clasificados" value={`${pct}%`} subtitle={`${fmtNum(AD.clasificados)} de ${fmtNum(AD.total)}`} color={pct > 70 ? 'text-wc-green' : 'text-wc-amber'} />
        <KpiCard icon="❓" label="Sin Clasificar" value={fmtNum(AD.sinClasificar)} subtitle="Pendiente | Clasificar" color="text-wc-red" />
        <KpiCard icon="⚠️" label="Duplicados" value={fmtNum(AD.duplicados)} subtitle="Misma llave_control" color="text-wc-amber" />
      </div>

      <ChartBox title="Checklist de Calidad" subtitle="Campos obligatorios">
        <div className="space-y-2 mt-2">
          <AuditRow label="Fecha documento" done={AD.total} total={AD.total} status="ok" />
          <AuditRow label="Proveedor normalizado" done={AD.total} total={AD.total} status="ok" />
          <AuditRow label="Rubro asignado" done={AD.clasificados} total={AD.total} status="warning" />
          <AuditRow label="Empresa operativa" done={0} total={AD.total} status="error" />
          <AuditRow label="Centro de costo" done={AD.total - AD.sinCentroCosto} total={AD.total} status="error" />
          <AuditRow label="Fecha de pago" done={0} total={AD.total} status="error" />
          <AuditRow label="Soporte / Comprobante" done={0} total={AD.total} status="error" />
          <AuditRow label="Registro en Xubio" done={0} total={AD.total} status="error" />
        </div>
      </ChartBox>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="Por Filtro Rápido">
          <div className="space-y-2 mt-2">
            {[
              ['Pendiente | Clasificar', 680, 'text-wc-red'],
              ['RRHH | Sueldos', 180, 'text-wc-green'],
              ['Mayorista | Conectividad', 85, 'text-wc-green'],
              ['Fondo fijo | A rendir', 53, 'text-wc-amber'],
              ['CAPEX | Módem / ONU', 38, 'text-wc-cyan'],
              ['Alquileres | Recurrente', 42, 'text-wc-green'],
              ['RRHH | Cargas sociales', 95, 'text-wc-green'],
            ].map(([label, count, color], i) => (
              <div key={i} className="flex items-center gap-3 py-1.5">
                <span className={`text-xs font-mono w-8 text-right ${color}`}>{count}</span>
                <div className="flex-1">
                  <div className="text-xs text-wc-text">{label}</div>
                  <div className="w-full h-1 bg-wc-border rounded-full mt-1">
                    <div className="h-full rounded-full bg-wc-accent" style={{ width: `${(count / AD.total * 100)}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartBox>

        <ChartBox title="Acciones Recomendadas">
          <div className="space-y-3 mt-2">
            {[
              ['alta', 'Asignar empresa operativa', 'Sin esto no se separa gasto ISP del grupo.'],
              ['alta', 'Clasificar 680 pendientes', 'Empezar por mayor monto. Usar filtro_rapido.'],
              ['media', 'Revisar 45 duplicados', 'Misma fecha + proveedor + tipo + importe.'],
              ['media', 'Cargar centros de costo', 'Solo 32 registros tienen CC asignado.'],
              ['baja', 'Vincular con Xubio', 'Cruzar manuales con formales desde mayo.'],
            ].map(([prio, title, detail], i) => (
              <div key={i} className={`border-l-2 ${prio === 'alta' ? 'border-l-red-500 bg-red-500/5' : prio === 'media' ? 'border-l-amber-500 bg-amber-500/5' : 'border-l-cyan-500 bg-cyan-500/5'} rounded-r-lg px-3 py-2`}>
                <div className="text-xs font-semibold">{title}</div>
                <div className="text-[11px] text-wc-text2 mt-0.5">{detail}</div>
              </div>
            ))}
          </div>
        </ChartBox>
      </div>
    </div>
  )
}

// Fila de checklist
function AuditRow({ label, done, total, status }) {
  const pct = total > 0 ? (done / total) * 100 : 0
  const icons = { ok: <CheckCircle className="w-4 h-4 text-wc-green" />, warning: <AlertTriangle className="w-4 h-4 text-wc-amber" />, error: <XCircle className="w-4 h-4 text-wc-red" /> }
  const barColor = { ok: 'bg-wc-green', warning: 'bg-wc-amber', error: 'bg-wc-red' }
  return (
    <div className="flex items-center gap-3 py-2 px-3 bg-wc-surface2/50 rounded-lg">
      {icons[status]}
      <span className="text-sm flex-1">{label}</span>
      <span className="text-xs font-mono text-wc-text2">{fmtNum(done)}/{fmtNum(total)}</span>
      <div className="w-20 h-1.5 bg-wc-border rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${barColor[status]}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
