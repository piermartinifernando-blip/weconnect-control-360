// Dashboard Ejecutivo — KPIs, P&L, resultado operativo
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts'
import KpiCard from '../components/KpiCard'
import AlertBanner from '../components/AlertBanner'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtShort, fmtPeriod, calcVar } from '../lib/formatters'

export default function DashboardTab({ ingresos, egresos, clientes, alertas }) {
  const ultimo = ingresos[ingresos.length - 1] || {}
  const penultimo = ingresos[ingresos.length - 2] || {}
  const arpu = clientes?.habilitados ? ultimo.cobrado / clientes.habilitados : 0
  const egresosPeriodo = egresos?.porPeriodo || []
  const lastEgreso = egresosPeriodo[egresosPeriodo.length - 1] || {}
  const resultado = (ultimo.cobrado || 0) - (lastEgreso.total || 0)
  const plData = buildPLData(ingresos, egresosPeriodo)

  return (
    <div className="space-y-6 animate-fade-up">
      {alertas?.filter(a => a.tipo === 'critico').map((a, i) => (
        <AlertBanner key={i} {...a} />
      ))}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiCard icon="💰" label="Cobrado" value={fmtShort(ultimo.cobrado)} subtitle={fmtPeriod(ultimo.periodo)} variation={calcVar(ultimo.cobrado, penultimo.cobrado)} color="text-wc-green" />
        <KpiCard icon="📄" label="Facturado" value={fmtShort(ultimo.facturado)} subtitle={fmtPeriod(ultimo.periodo)} variation={calcVar(ultimo.facturado, penultimo.facturado)} color="text-wc-cyan" />
        <KpiCard icon="👥" label="Habilitados" value={clientes?.habilitados?.toLocaleString('es-AR') || '—'} subtitle={`${clientes?.bloqueados || 0} bloqueados`} color="text-wc-accent" />
        <KpiCard icon="📊" label="ARPU" value={fmtShort(arpu)} subtitle="Cobrado / Hab." color="text-wc-amber" />
        <KpiCard icon="📤" label="Egresos" value={fmtShort(lastEgreso.total)} subtitle={fmtPeriod(lastEgreso.periodo)} color="text-wc-red" />
        <KpiCard icon="📈" label="Resultado" value={fmtShort(resultado)} subtitle="Cobrado - Egresos" color={resultado >= 0 ? 'text-wc-green' : 'text-wc-red'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="Ingresos vs Egresos" subtitle="Evolución mensual">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={plData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="cobrado" name="Cobrado" fill={CHART_COLORS.green} radius={[3,3,0,0]} />
              <Bar dataKey="egresos" name="Egresos" fill={CHART_COLORS.red} radius={[3,3,0,0]} opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Resultado Operativo" subtitle="Cobrado - Egresos por mes">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={plData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
              <ReferenceLine y={0} stroke={CHART_COLORS.text} strokeDasharray="3 3" />
              <Bar dataKey="resultado" name="Resultado" fill={CHART_COLORS.accent} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      {alertas?.filter(a => a.tipo !== 'critico').map((a, i) => (
        <AlertBanner key={i} {...a} />
      ))}
    </div>
  )
}

// Cruzar ingresos con egresos para P&L
function buildPLData(ingresos, egresosPeriodo) {
  const egrMap = {}
  egresosPeriodo.forEach(e => { egrMap[e.periodo] = e })
  return ingresos.slice(-7).map(ing => {
    const egr = egrMap[ing.periodo]
    return { label: fmtPeriod(ing.periodo), cobrado: ing.cobrado, facturado: ing.facturado, egresos: egr?.total || 0, resultado: ing.cobrado - (egr?.total || 0) }
  })
}
