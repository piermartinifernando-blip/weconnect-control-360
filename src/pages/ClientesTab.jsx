// Tab Clientes — zonas, altas, mora, deuda por estado
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '../components/KpiCard'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtPeriod, fmtPct, fmtNum, fmtShort } from '../lib/formatters'

const ZONE_COLORS = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899','#3b82f6','#64748b']

export default function ClientesTab({ clientes, mora }) {
  if (!clientes) return <div className="text-center py-20 text-wc-text2">Sin datos de clientes</div>

  const evol = clientes.evolucion || []
  const zonasDonut = (clientes.porZona || []).map(z => ({ name: z.zona, value: z.total }))

  // Estimar habilitados acumulados por mes (inverso desde total actual)
  let hab = clientes.habilitados
  const evolLine = [...evol].reverse().map(e => {
    const row = { label: fmtPeriod(e.periodo), habilitados: hab, altas: e.altas }
    hab -= e.altas  // restar altas para ir hacia atrás
    return row
  }).reverse()

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiCard icon="👥" label="Habilitados" value={fmtNum(clientes.habilitados)} subtitle="Activos hoy" color="text-wc-accent" />
        <KpiCard icon="🚫" label="Bloqueados" value={fmtNum(clientes.bloqueados)} subtitle={fmtPct(mora?.tasaMora) + ' mora'} color="text-wc-amber" />
        <KpiCard icon="📴" label="Sin Servicio" value={fmtNum(clientes.sinServicio)} subtitle="Bajas acumuladas" color="text-wc-red" />
        <KpiCard icon="📈" label="Altas Abr" value={fmtNum(evol[evol.length - 2]?.altas)} subtitle="Último mes completo" color="text-wc-green" />
        <KpiCard icon="💸" label="Deuda Total" value={fmtShort(clientes.deudaTotal)} subtitle={`${fmtNum(5330)} clientes c/deuda`} color="text-wc-red" />
        <KpiCard icon="📊" label="Deuda Prom. Hab" value={fmtShort(clientes.avgDeudaHab)} subtitle="Por habilitado" color="text-wc-amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartBox title="Altas Mensuales" subtitle="Nuevos clientes por mes" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={evol.slice(0, -1).map(e => ({ label: fmtPeriod(e.periodo), altas: e.altas }))}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <Tooltip content={<WcTooltip />} />
              <Bar dataKey="altas" name="Altas" fill={CHART_COLORS.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Clientes por Zona" subtitle="Distribución actual">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="Deuda por Estado">
          <div className="space-y-3 mt-2">
            {[
              ['Habilitados', clientes.deudaHabilitados, clientes.habilitados, 'text-wc-green'],
              ['Bloqueados', clientes.deudaBloqueados, clientes.bloqueados, 'text-wc-amber'],
              ['Sin Servicio', clientes.deudaSinServicio, clientes.sinServicio, 'text-wc-red'],
            ].map(([label, deuda, cant, color], i) => (
              <div key={i} className="flex items-center gap-3 py-2 px-3 bg-wc-surface2/50 rounded-lg">
                <span className={`text-sm font-semibold ${color} w-28`}>{label}</span>
                <div className="flex-1">
                  <div className="w-full h-2 bg-wc-border rounded-full">
                    <div className="h-full rounded-full bg-wc-accent" style={{ width: `${(deuda / clientes.deudaTotal) * 100}%` }} />
                  </div>
                </div>
                <span className="text-xs font-mono text-wc-text w-20 text-right">{fmtShort(deuda)}</span>
                <span className="text-xs text-wc-text2 w-16 text-right">{fmtNum(cant)} cli</span>
              </div>
            ))}
          </div>
        </ChartBox>

        {mora && (
          <ChartBox title="Bloqueados por Antigüedad" subtitle={`${fmtNum(mora.totalBloqueados)} bloqueados, ${fmtPct(mora.tasaMora)} tasa mora`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
              {mora.bloqueadosPorAntiguedad.map((r, i) => (
                <div key={i} className="bg-wc-surface2 rounded-lg p-4 text-center border border-wc-border/50">
                  <div className="text-2xl font-bold font-mono text-wc-accent">{r.cantidad}</div>
                  <div className="text-xs text-wc-text2 mt-1">{r.rango}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-wc-text2 mt-3">200 de 205 bloqueados con menos de 15 días. Mora joven, recupero activo.</p>
          </ChartBox>
        )}
      </div>
    </div>
  )
}
