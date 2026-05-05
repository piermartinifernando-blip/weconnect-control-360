// Tab Auditoría — calidad de datos real, checklist, acciones
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import KpiCard from '../components/KpiCard'
import ChartBox from '../components/ChartBox'
import AlertBanner from '../components/AlertBanner'
import { fmtNum, fmtShort, fmtPct } from '../lib/formatters'

export default function AuditoriaTab({ auditoria, egresos }) {
  const ad = auditoria || {}
  const filtros = egresos?.porFiltroRapido || []
  const total = ad.totalRegistros || 1312
  const pctClasif = total > 0 ? ((ad.clasificados || 0) / total * 100) : 0

  return (
    <div className="space-y-6 animate-fade-up">
      <AlertBanner tipo="critico" titulo="0% empresa operativa asignada" detalle={`${fmtNum(total)} de ${fmtNum(total)} registros sin empresa_operativa. Imposible separar gastos ISP vs grupo.`} />
      <AlertBanner tipo="critico" titulo={`${fmtNum(ad.sinClasificar)} pendientes = ${fmtShort(750565738)}`} detalle="35% de registros sin clasificación de gestión. Empezar por mayor importe." />
      <AlertBanner tipo="warning" titulo="100% estado_pago = Estimado" detalle="Ningún registro tiene fecha de pago confirmada ni vinculación con Xubio." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard icon="📊" label="Registros" value={fmtNum(total)} subtitle="Con fecha válida" color="text-wc-accent" />
        <KpiCard icon="✅" label="Clasificados" value={fmtPct(pctClasif)} subtitle={`${fmtNum(ad.clasificados)} de ${fmtNum(total)}`} color={pctClasif > 70 ? 'text-wc-green' : 'text-wc-amber'} />
        <KpiCard icon="❓" label="Sin Clasificar" value={fmtNum(ad.sinClasificar)} subtitle="Pendiente | Clasificar" color="text-wc-red" />
        <KpiCard icon="⚠️" label="Duplicados" value={fmtNum(ad.duplicadosEstimados)} subtitle="Misma llave_control" color="text-wc-amber" />
      </div>

      <ChartBox title="Checklist de Calidad" subtitle="Campos obligatorios — estado real">
        <div className="space-y-2 mt-2">
          <AuditRow label="Fecha documento" done={ad.conFechaValida} total={total} status="ok" />
          <AuditRow label="Proveedor original" done={ad.conProveedor} total={total} status="ok" />
          <AuditRow label="Proveedor normalizado" done={ad.conProveedorNorm} total={total} status="warning" />
          <AuditRow label="Rubro asignado" done={ad.conRubro} total={total} status="ok" />
          <AuditRow label="Empresa operativa" done={ad.conEmpresaOp} total={total} status="error" />
          <AuditRow label="Centro de costo" done={ad.conCentroCosto} total={total} status="error" />
          <AuditRow label="Fecha de pago" done={ad.conFechaPago} total={total} status="error" />
          <AuditRow label="Soporte / Comprobante" done={ad.conSoporte} total={total} status="error" />
          <AuditRow label="Registro en Xubio" done={ad.conXubio} total={total} status="error" />
        </div>
      </ChartBox>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="Por Filtro Rápido" subtitle="Clasificación de gestión sugerida">
          <div className="space-y-2 mt-2">
            {filtros.map((f, i) => {
              const isPend = f.filtro.includes('Pendiente')
              const color = isPend ? 'text-wc-red' : f.filtro.includes('CAPEX') ? 'text-wc-cyan' : 'text-wc-green'
              return (
                <div key={i} className="flex items-center gap-3 py-1.5">
                  <span className={`text-xs font-mono w-10 text-right ${color}`}>{f.registros}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-wc-text">{f.filtro}</span>
                      <span className="text-xs font-mono text-wc-text2">{fmtShort(f.monto)}</span>
                    </div>
                    <div className="w-full h-1 bg-wc-border rounded-full mt-1">
                      <div className="h-full rounded-full bg-wc-accent" style={{ width: `${(f.monto / 750565738) * 100}%` }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ChartBox>

        <ChartBox title="Acciones Recomendadas" subtitle="Prioridad de resolución">
          <div className="space-y-3 mt-2">
            {[
              ['alta', 'Asignar empresa operativa (0/1.312)', 'Sin esto no hay P&L por empresa. Campo crítico.'],
              ['alta', 'Clasificar 460 pendientes ($750.6M)', 'El 29% del monto no tiene gestión. Empezar por mayor importe.'],
              ['alta', 'Clasificar abril completo (334 reg)', 'Todo abril tiene criterio_gestion vacío.'],
              ['media', 'Normalizar 424 proveedores faltantes', '888 de 1.312 tienen proveedor_normalizado.'],
              ['media', 'Revisar 45 posibles duplicados', 'Misma fecha + proveedor + tipo + importe.'],
              ['media', 'Completar centros de costo (32/1.312)', 'Solo 2.4% tiene CC asignado.'],
              ['baja', 'Vincular con Xubio', 'Cruzar registros manuales con formales.'],
            ].map(([prio, title, detail], i) => (
              <div key={i} className={`border-l-2 ${prio === 'alta' ? 'border-l-red-500 bg-red-500/5' : prio === 'media' ? 'border-l-amber-500 bg-amber-500/5' : 'border-l-cyan-500 bg-cyan-500/5'} rounded-r-lg px-3 py-2`}>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${prio === 'alta' ? 'bg-red-500/20 text-red-400' : prio === 'media' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'}`}>{prio}</span>
                  <span className="text-xs font-semibold">{title}</span>
                </div>
                <div className="text-[11px] text-wc-text2 mt-1 ml-12">{detail}</div>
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
