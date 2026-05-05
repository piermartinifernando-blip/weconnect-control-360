// Tab Ingresos — facturación neta, cobranza, canales de pago
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KpiCard from '../components/KpiCard'
import ChartBox, { CHART_COLORS, WcTooltip } from '../components/ChartBox'
import { fmtShort, fmtPeriod, fmtPct, fmtNum, calcVar } from '../lib/formatters'

const PIE_COLORS = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899','#3b82f6','#64748b','#a78bfa','#f97316','#14b8a6']

export default function IngresosTab({ ingresos, cobranza }) {
  const completos = ingresos.filter(i => i.periodo !== '2026-05')
  const ultimo = completos[completos.length - 1] || {}
  const penultimo = completos[completos.length - 2] || {}
  const cobrabilidad = ultimo.facturado ? (ultimo.cobrado / ultimo.facturado) * 100 : 0
  const areaData = completos.map(i => ({ label: fmtPeriod(i.periodo), facturado: i.facturado, cobrado: i.cobrado }))
  const canales = cobranza?.porCanal || []

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard icon="💰" label="Cobrado Abr" value={fmtShort(ultimo.cobrado)} subtitle="44.115 operaciones total" variation={calcVar(ultimo.cobrado, penultimo.cobrado)} color="text-wc-green" />
        <KpiCard icon="📄" label="Facturado Abr" value={fmtShort(ultimo.facturado)} subtitle="61.688 facturas total" variation={calcVar(ultimo.facturado, penultimo.facturado)} color="text-wc-cyan" />
        <KpiCard icon="📉" label="Brecha Abr" value={fmtShort(ultimo.facturado - ultimo.cobrado)} subtitle="Facturado - Cobrado" color="text-wc-amber" />
        <KpiCard icon="✅" label="Cobrabilidad" value={fmtPct(cobrabilidad)} subtitle="Cobrado / Facturado" color={cobrabilidad > 90 ? 'text-wc-green' : 'text-wc-amber'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartBox title="Facturado vs Cobrado" subtitle="Evolución mensual (sin mayo parcial)" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={areaData}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.border} />
              <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} tickFormatter={v => fmtShort(v)} />
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="facturado" name="Facturado" stroke={CHART_COLORS.cyan} fill={CHART_COLORS.cyan} fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="cobrado" name="Cobrado" stroke={CHART_COLORS.green} fill={CHART_COLORS.green} fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Canales de Cobranza" subtitle="Acumulado histórico por monto">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={canales} dataKey="monto" nameKey="canal" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2}>
                {canales.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip content={<WcTooltip formatter={fmtShort} />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      <ChartBox title="Detalle Mensual">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead><tr className="text-wc-text2 border-b border-wc-border">
              <th className="text-left py-2 px-3">Período</th><th className="text-right py-2 px-3">Facturado</th>
              <th className="text-right py-2 px-3">Cobrado</th><th className="text-right py-2 px-3">Brecha</th>
              <th className="text-right py-2 px-3">Cobrab.</th>
            </tr></thead>
            <tbody>{ingresos.map((r, i) => {
              const cob = r.facturado ? (r.cobrado / r.facturado) * 100 : 0
              const parcial = r.periodo === '2026-05'
              return (
                <tr key={i} className={`border-b border-wc-border/50 hover:bg-wc-surface2/50 ${parcial ? 'opacity-50' : ''}`}>
                  <td className="py-2 px-3 font-mono">{fmtPeriod(r.periodo)}{parcial ? ' ⏳' : ''}</td>
                  <td className="text-right py-2 px-3 font-mono text-wc-cyan">{fmtShort(r.facturado)}</td>
                  <td className="text-right py-2 px-3 font-mono text-wc-green">{fmtShort(r.cobrado)}</td>
                  <td className="text-right py-2 px-3 font-mono text-wc-amber">{fmtShort(r.facturado - r.cobrado)}</td>
                  <td className={`text-right py-2 px-3 font-mono ${cob > 90 ? 'text-wc-green' : 'text-wc-amber'}`}>{fmtPct(cob)}</td>
                </tr>
              )
            })}</tbody>
          </table>
        </div>
      </ChartBox>
    </div>
  )
}
