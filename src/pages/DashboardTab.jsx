// Dashboard Ejecutivo — KPIs, P&L, resultado operativo
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts'
import KpiCard from '../components/KpiCard'
import AlertBanner from '../components/AlertBanner'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtShort, fmtPeriod, fmtNum, calcVar } from '../lib/formatters'

export default function DashboardTab({ ingresos, egresos, clientes, alertas }) {
  // Último mes completo = abril (mayo es parcial)
  const completos = ingresos.filter(i => i.periodo !== '2026-05')
  const ultimo = completos[completos.length - 1] || {}
  const penultimo = completos[completos.length - 2] || {}
  const arpu = clientes?.habilitados ? Math.round(ultimo.cobrado / clientes.habilitados) : 0

  // Egresos último período
  const egresosPeriodo = egresos?.porPeriodo || []
  const lastEgreso = egresosPeriodo[egresosPeriodo.length - 1] || {}
  const resultado = (ultimo.cobrado || 0) - (lastEgreso.total || 0)

  // Datos para gráfico P&L
  const egrMap = {}
  egresosPeriodo.forEach(e => { egrMap[e.periodo] = e })
  const plData = completos.slice(-6).map(ing => {
    const egr = egrMap[ing.periodo]
    return {
      label: fmtPeriod(ing.periodo),
      cobrado: ing.cobrado,
      egresos: egr?.total || 0,
      resultado: ing.cobrado - (egr?.total || 0),
    }
  })

  return (
    <div className="space-y-6 animate-fade-up">
      {alertas?.filter(a => a.tipo === 'critico').map((a, i) => (
        <AlertBanner key={i} {...a} />
      ))}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiCard icon="💰" label="Cobrado Abr" value={fmtShort(ultimo.cobrado)} subtitle="Mes completo" variation={calcVar(ultimo.cobrado, penultimo.cobrado)} color="text-wc-green" />
        <KpiCard icon="📄" label="Facturado Abr" value={fmtShort(ultimo.facturado)} subtitle="Neto (FA+FB-notas)" variation={calcVar(ultimo.facturado, penultimo.facturado)} color="text-wc-cyan" />
        <KpiCard icon="👥" label="Habilitados" value={fmtNum(clientes?.habilitados)} subtitle={`${fmtNum(clientes?.bloqueados)} bloqueados`} color="text-wc-accent" />
        <KpiCard icon="📊" label="ARPU" value={fmtShort(arpu)} subtitle="Cobrado / Hab." color="text-wc-amber" />
        <KpiCard icon="📤" label="Egresos Abr" value={fmtShort(lastEgreso.total)} subtitle={`${fmtNum(egresos?.totalRegistros)} registros`} color="text-wc-red" />
        <KpiCard icon="📈" label="Resultado" value={fmtShort(resultado)} subtitle="Cobrado - Egresos" color={resultado >= 0 ? 'text-wc-green' : 'text-wc-red'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="Ingresos vs Egresos" subtitle="Últimos 6 meses completos">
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

        <ChartBox title="Resultado Operativo" subtitle="Cobrado - Egresos (grupo completo)">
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
