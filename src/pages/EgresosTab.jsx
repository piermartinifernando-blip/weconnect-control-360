// Tab Egresos — OPEX vs CAPEX vs Pendiente, rubros, proveedores, medios de pago
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '../components/KpiCard'
import AlertBanner from '../components/AlertBanner'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtShort, fmtPeriod, fmtNum, fmtPct } from '../lib/formatters'

const RUBRO_COLORS = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899','#3b82f6','#64748b','#a78bfa','#f97316','#14b8a6','#ef4444','#22d3ee']

export default function EgresosTab({ egresos }) {
  if (!egresos) return <div className="text-center py-20 text-wc-text2">Sin datos de egresos</div>

  const periodos = egresos.porPeriodo || []
  const totalGen = egresos.totalGeneral || 0
  const rubros = egresos.topRubros || []
  const proveedores = egresos.topProveedores || []
  const medios = egresos.porMedioPago || []
  const criterios = egresos.porCriterioGestion || []

  // Datos para stacked bar con 3 categorías
  const stackData = periodos.map(p => ({
    label: fmtPeriod(p.periodo),
    OPEX: p.opex,
    CAPEX: p.capex,
    Pendiente: p.pendiente,
  }))

  return (
    <div className="space-y-6 animate-fade-up">
      <AlertBanner tipo="warning" titulo="Egresos incluyen las 15 empresas del grupo" detalle="Break-even real del ISP requiere separar intercompany. 100% sin empresa_operativa." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard icon="📤" label="Total 4 meses" value={fmtShort(totalGen)} subtitle={`${fmtNum(egresos.totalRegistros)} registros`} color="text-wc-red" />
        <KpiCard icon="🔧" label="OPEX clasificado" value={fmtShort(criterios.find(c => c.criterio === 'OPEX recurrente')?.monto || 0)} subtitle={`${fmtNum(criterios.find(c => c.criterio === 'OPEX recurrente')?.registros || 0)} reg`} color="text-wc-amber" />
        <KpiCard icon="🏗" label="CAPEX clasificado" value={fmtShort(criterios.find(c => c.criterio === 'CAPEX')?.monto || 0)} subtitle={`${fmtNum(criterios.find(c => c.criterio === 'CAPEX')?.registros || 0)} reg`} color="text-wc-cyan" />
        <KpiCard icon="❓" label="Pendiente" value={fmtShort(criterios.find(c => c.criterio === 'Pendiente')?.monto || 0)} subtitle={`${fmtNum(criterios.find(c => c.criterio === 'Pendiente')?.registros || 0)} reg sin clasificar`} color="text-wc-pink" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartBox title="OPEX / CAPEX / Pendiente" subtitle="Por período (Ene-Abr 2026)">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stackData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="OPEX" stackId="a" fill={CHART_COLORS.amber} />
              <Bar dataKey="CAPEX" stackId="a" fill={CHART_COLORS.cyan} />
              <Bar dataKey="Pendiente" stackId="a" fill={CHART_COLORS.pink} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Medios de Pago" subtitle="Distribución acumulada">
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

      <ChartBox title="Top 12 Rubros" subtitle="Ranking por monto acumulado">
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={rubros} layout="vertical" margin={{ left: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
            <XAxis type="number" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
            <YAxis type="category" dataKey="rubro" width={170} tick={{ fill: CHART_COLORS.text, fontSize: 10 }} />
            <Tooltip content={<WcTooltip formatter={fmtShort} />} />
            <Bar dataKey="monto" name="Monto" radius={[0,4,4,0]}>
              {rubros.map((r, i) => <Cell key={i} fill={r.tipo === 'CAPEX' ? CHART_COLORS.cyan : CHART_COLORS.amber} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartBox>

      <ChartBox title="Top 10 Proveedores">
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
                <td className="text-right py-2 px-3 font-mono text-wc-text2">{fmtPct((p.monto / totalGen) * 100)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </ChartBox>
    </div>
  )
}
