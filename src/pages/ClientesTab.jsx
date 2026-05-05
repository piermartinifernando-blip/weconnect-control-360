// Tab Clientes — evolución, altas/bajas, churn, zonas, mora
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '../components/KpiCard'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtPeriod, fmtPct, fmtNum, calcVar } from '../lib/formatters'

const ZONE_COLORS = ['#8b5cf6','#06b6d4','#10b981']

export default function ClientesTab({ clientes, mora }) {
  if (!clientes) return <div className="text-center py-20 text-wc-text2">Sin datos de clientes</div>

  const evol = clientes.evolucion || []
  const ultimo = evol[evol.length - 1] || {}
  const penultimo = evol[evol.length - 2] || {}
  const churn = penultimo.habilitados ? (ultimo.bajas / penultimo.habilitados) * 100 : 0
  const neto = (ultimo.altas || 0) - (ultimo.bajas || 0)

  const altasBajasData = evol.map(e => ({
    label: fmtPeriod(e.periodo), altas: e.altas, bajas: -e.bajas, habilitados: e.habilitados,
  }))
  const zonasDonut = (clientes.porZona || []).map(z => ({ name: z.zona, value: z.habilitados }))

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiCard icon="👥" label="Habilitados" value={fmtNum(clientes.habilitados)} subtitle="Activos hoy" color="text-wc-accent" />
        <KpiCard icon="🚫" label="Bloqueados" value={fmtNum(clientes.bloqueados)} subtitle={fmtPct((clientes.bloqueados / clientes.habilitados) * 100) + ' del total'} color="text-wc-amber" />
        <KpiCard icon="📴" label="Sin Servicio" value={fmtNum(clientes.sinServicio)} subtitle="Bajas acumuladas" color="text-wc-red" />
        <KpiCard icon="📈" label="Altas Mes" value={fmtNum(ultimo.altas)} subtitle={fmtPeriod(ultimo.periodo)} variation={calcVar(ultimo.altas, penultimo.altas)} color="text-wc-green" />
        <KpiCard icon="📉" label="Bajas Mes" value={fmtNum(ultimo.bajas)} subtitle={fmtPeriod(ultimo.periodo)} color="text-wc-red" />
        <KpiCard icon="🔄" label="Churn" value={fmtPct(churn)} subtitle={`Neto: +${neto}`} color={churn < 2 ? 'text-wc-green' : 'text-wc-amber'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartBox title="Evolución de Clientes" subtitle="Habilitados por mes" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={altasBajasData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} domain={['dataMin - 100', 'dataMax + 100']} />
              <Tooltip content={<WcTooltip />} />
              <Line type="monotone" dataKey="habilitados" name="Habilitados" stroke={CHART_COLORS.accent} strokeWidth={2.5} dot={{ fill: CHART_COLORS.accent, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Clientes por Zona">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={zonasDonut} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3}>
                {zonasDonut.map((_, i) => <Cell key={i} fill={ZONE_COLORS[i % ZONE_COLORS.length]} />)}
              </Pie>
              <Tooltip content={<WcTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      <ChartBox title="Altas vs Bajas" subtitle="Movimiento mensual">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={altasBajasData}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
            <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
            <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
            <Tooltip content={<WcTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="altas" name="Altas" fill={CHART_COLORS.green} radius={[3,3,0,0]} />
            <Bar dataKey="bajas" name="Bajas" fill={CHART_COLORS.red} radius={[0,0,3,3]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartBox>

      {mora && (
        <ChartBox title="Bloqueados por Antigüedad">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
            {mora.bloqueadosPorAntigüedad.map((r, i) => (
              <div key={i} className="bg-wc-surface2 rounded-lg p-4 text-center border border-wc-border/50">
                <div className="text-2xl font-bold font-mono text-wc-accent">{r.cantidad}</div>
                <div className="text-xs text-wc-text2 mt-1">{r.rango}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-wc-text2 mt-3">155 de 156 bloqueados con menos de 15 días. Recupero activo y sano.</p>
        </ChartBox>
      )}
    </div>
  )
}
