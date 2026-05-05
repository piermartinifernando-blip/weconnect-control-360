// Tab Egresos — OPEX vs CAPEX, rubros, proveedores, medios de pago
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '../components/KpiCard'
import AlertBanner from '../components/AlertBanner'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtShort, fmtPeriod, fmtNum, fmtPct, calcVar } from '../lib/formatters'

const RUBRO_COLORS = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899','#3b82f6','#64748b','#a78bfa','#f97316','#14b8a6']

export default function EgresosTab({ egresos }) {
  if (!egresos) return <div className="text-center py-20 text-wc-text2">Sin datos de egresos</div>

  const periodos = egresos.porPeriodo || []
  const last = periodos[periodos.length - 1] || {}
  const prev = periodos[periodos.length - 2] || {}
  const totalGeneral = periodos.reduce((s, p) => s + p.opex + p.capex, 0)
  const stackData = periodos.map(p => ({ label: fmtPeriod(p.periodo), OPEX: p.opex, CAPEX: p.capex }))
  const rubros = egresos.topRubros || []
  const proveedores = egresos.topProveedores || []
  const medios = egresos.porMedioPago || []

  return (
    <div className="space-y-6 animate-fade-up">
      <AlertBanner tipo="warning" titulo="Egresos incluyen las 15 empresas del grupo" detalle="Break-even real del ISP requiere separar intercompany." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard icon="📤" label="Egresos Mes" value={fmtShort(last.total)} subtitle={fmtPeriod(last.periodo)} variation={calcVar(last.total, prev.total)} color="text-wc-red" />
        <KpiCard icon="🔧" label="OPEX" value={fmtShort(last.opex)} subtitle={fmtPct((last.opex / (last.total || 1)) * 100) + ' del total'} color="text-wc-amber" />
        <KpiCard icon="🏗" label="CAPEX" value={fmtShort(last.capex)} subtitle={fmtPct((last.capex / (last.total || 1)) * 100) + ' del total'} color="text-wc-cyan" />
        <KpiCard icon="🏢" label="Proveedores" value={fmtNum(proveedores.length)} subtitle={`${fmtNum(proveedores.reduce((s,p) => s + p.registros, 0))} registros`} color="text-wc-accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="OPEX vs CAPEX" subtitle="Evolución mensual">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stackData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="OPEX" stackId="a" fill={CHART_COLORS.amber} />
              <Bar dataKey="CAPEX" stackId="a" fill={CHART_COLORS.cyan} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Medios de Pago">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={medios} dataKey="monto" nameKey="medio" cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={2}>
                {medios.map((_, i) => <Cell key={i} fill={RUBRO_COLORS[i % RUBRO_COLORS.length]} />)}
              </Pie>
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      <ChartBox title="Top Rubros" subtitle="Ranking por monto">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={rubros} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
            <XAxis type="number" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
            <YAxis type="category" dataKey="rubro" width={160} tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
            <Tooltip content={<WcTooltip formatter={fmtShort} />} />
            <Bar dataKey="monto" name="Monto" radius={[0,4,4,0]}>
              {rubros.map((r, i) => <Cell key={i} fill={r.tipo === 'CAPEX' ? CHART_COLORS.cyan : CHART_COLORS.amber} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartBox>

      <ChartBox title="Top Proveedores">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead><tr className="text-wc-text2 border-b border-wc-border">
              <th className="text-left py-2 px-3">#</th><th className="text-left py-2 px-3">Proveedor</th>
              <th className="text-right py-2 px-3">Monto</th><th className="text-right py-2 px-3">Reg.</th>
              <th className="text-right py-2 px-3">%</th>
            </tr></thead>
            <tbody>{proveedores.map((p, i) => (
              <tr key={i} className="border-b border-wc-border/50 hover:bg-wc-surface2/50">
                <td className="py-2 px-3 text-wc-text2">{i+1}</td>
                <td className="py-2 px-3 font-medium">{p.proveedor}</td>
                <td className="text-right py-2 px-3 font-mono text-wc-accent">{fmtShort(p.monto)}</td>
                <td className="text-right py-2 px-3 font-mono text-wc-text2">{p.registros}</td>
                <td className="text-right py-2 px-3 font-mono text-wc-text2">{fmtPct((p.monto / totalGeneral) * 100)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </ChartBox>
    </div>
  )
}
