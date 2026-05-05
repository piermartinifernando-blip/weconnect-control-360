// Hook principal — LEE SOLO DE SUPABASE, sin fallback a datos demo.
// Si Supabase falla o una vista no existe, muestra error claro.
import { useState, useEffect, useCallback } from 'react'
import { supabase, isSupabaseReady } from '../lib/supabase'

const INITIAL = {
  ingresos: [],
  clientes: null,
  mora: null,
  egresos: null,
  cobranza: null,
  alertas: [],
  auditoria: null,
  loading: true,
  error: null,
  source: 'none',
}

// Helper: ejecuta query y tira error descriptivo si falla
async function query(vista, options = {}) {
  let q = supabase.from(vista).select(options.select || '*')
  if (options.order) q = q.order(options.order)
  if (options.limit) q = q.limit(options.limit)
  const { data, error } = await q
  if (error) throw new Error(`Vista "${vista}": ${error.message}`)
  return data || []
}

export function useWeConnectData() {
  const [data, setData] = useState(INITIAL)

  const fetchAll = useCallback(async () => {
    // Validar que Supabase esté configurado
    if (!isSupabaseReady()) {
      return {
        ...INITIAL,
        loading: false,
        error: 'VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY no configuradas. Revisá .env',
      }
    }

    try {
      // Consultas paralelas a las 4 vistas principales
      const [ingRows, cliRows, egrRows, cobRows] = await Promise.all([
        query('vw_resultado_mensual', { order: 'periodo' }),
        query('vw_clientes_resumen'),
        query('vw_egresos_mensual_normalizado', { order: 'periodo' }),
        query('vw_cobranza_por_canal'),
      ])

      // --- INGRESOS ---
      const ingresos = ingRows.map(r => ({
        periodo: r.periodo,
        facturado: Number(r.facturado) || 0,
        cobrado: Number(r.cobrado) || 0,
      }))

      // --- CLIENTES ---
      const cli = cliRows[0] || {}
      const clientes = {
        total: Number(cli.total) || 0,
        habilitados: Number(cli.habilitados) || 0,
        bloqueados: Number(cli.bloqueados) || 0,
        sinServicio: Number(cli.sin_servicio) || 0,
        deudaTotal: Number(cli.deuda_total) || 0,
        deudaHabilitados: Number(cli.deuda_habilitados) || 0,
        deudaBloqueados: Number(cli.deuda_bloqueados) || 0,
        deudaSinServicio: Number(cli.deuda_sin_servicio) || 0,
        avgDeudaHab: Number(cli.avg_deuda_hab) || 0,
        avgDeudaBloq: Number(cli.avg_deuda_bloq) || 0,
        // Zonas y evolución vienen de consultas extra si existen
        porZona: [],
        evolucion: [],
      }

      // Consultas secundarias (no bloquean si fallan)
      try {
        const zonas = await query('vw_clientes_por_zona')
        clientes.porZona = zonas.map(z => ({
          zona: z.ciudad || z.zona,
          total: Number(z.total) || 0,
        }))
      } catch { /* vista opcional */ }

      try {
        const evol = await query('vw_altas_por_mes', { order: 'periodo' })
        clientes.evolucion = evol.map(e => ({
          periodo: e.periodo,
          altas: Number(e.altas) || 0,
        }))
      } catch { /* vista opcional */ }

      // --- MORA ---
      let mora = null
      try {
        const moraRows = await query('vw_mora_bloqueados')
        if (moraRows.length > 0) {
          mora = {
            totalBloqueados: clientes.bloqueados,
            tasaMora: clientes.habilitados > 0
              ? (clientes.bloqueados / clientes.habilitados) * 100
              : 0,
            bloqueadosPorAntiguedad: moraRows.map(r => ({
              rango: r.rango || r.antigüedad,
              cantidad: Number(r.cantidad) || 0,
            })),
          }
        }
      } catch { /* vista opcional */ }

      // Si no hay vista de mora, calcular tasa básica
      if (!mora) {
        mora = {
          totalBloqueados: clientes.bloqueados,
          tasaMora: clientes.habilitados > 0
            ? (clientes.bloqueados / clientes.habilitados) * 100
            : 0,
          bloqueadosPorAntiguedad: [],
        }
      }

      // --- EGRESOS ---
      const egrPeriodos = egrRows.map(r => ({
        periodo: r.periodo,
        opex: Number(r.opex) || 0,
        capex: Number(r.capex) || 0,
        pendiente: Number(r.pendiente) || 0,
        total: Number(r.total) || 0,
      }))

      const egresos = {
        totalGeneral: egrPeriodos.reduce((s, p) => s + p.total, 0),
        totalRegistros: egrPeriodos.reduce((s, p) => s + (Number(p.registros) || 0), 0),
        porPeriodo: egrPeriodos,
        topRubros: [],
        topProveedores: [],
        porMedioPago: [],
        porCriterioGestion: [],
        porFiltroRapido: [],
      }

      // Consultas detalladas de egresos (no bloquean si fallan)
      try {
        const rubros = await query('vw_egresos_por_rubro', { order: 'monto', limit: 15 })
        egresos.topRubros = rubros.map(r => ({
          rubro: r.rubro, monto: Number(r.monto) || 0,
          registros: Number(r.registros) || 0, tipo: r.tipo || 'OPEX',
        }))
      } catch { /* vista opcional */ }

      try {
        const provs = await query('vw_egresos_por_proveedor', { order: 'monto', limit: 10 })
        egresos.topProveedores = provs.map(p => ({
          proveedor: p.proveedor || p.proveedor_normalizado,
          monto: Number(p.monto) || 0,
          registros: Number(p.registros) || 0,
        }))
      } catch { /* vista opcional */ }

      try {
        const medios = await query('vw_egresos_por_medio_pago')
        egresos.porMedioPago = medios.map(m => ({
          medio: m.medio_pago || m.medio,
          monto: Number(m.monto) || 0,
        }))
      } catch { /* vista opcional */ }

      try {
        const criterios = await query('vw_egresos_por_criterio')
        egresos.porCriterioGestion = criterios.map(c => ({
          criterio: c.criterio_gestion || c.criterio,
          monto: Number(c.monto) || 0,
          registros: Number(c.registros) || 0,
        }))
      } catch { /* vista opcional */ }

      try {
        const filtros = await query('vw_egresos_por_filtro_rapido')
        egresos.porFiltroRapido = filtros.map(f => ({
          filtro: f.filtro_rapido || f.filtro,
          monto: Number(f.monto) || 0,
          registros: Number(f.registros) || 0,
        }))
      } catch { /* vista opcional */ }

      // --- COBRANZA ---
      const cobranza = {
        totalCobranza: ingresos.reduce((s, i) => s + i.cobrado, 0),
        totalOperaciones: 0,
        porCanal: cobRows.map(c => ({
          canal: c.canal || c.destino,
          monto: Number(c.monto) || 0,
          ops: Number(c.operaciones) || Number(c.ops) || 0,
          pct: Number(c.porcentaje) || Number(c.pct) || 0,
        })),
        porZona: [],
      }
      cobranza.totalOperaciones = cobranza.porCanal.reduce((s, c) => s + c.ops, 0)

      try {
        const zonasCob = await query('vw_cobranza_por_zona')
        cobranza.porZona = zonasCob.map(z => ({
          zona: z.ciudad || z.zona,
          ops: Number(z.operaciones) || Number(z.ops) || 0,
        }))
      } catch { /* vista opcional */ }

      // --- AUDITORÍA ---
      let auditoria = null
      try {
        const audRows = await query('vw_auditoria_calidad')
        if (audRows.length > 0) {
          const a = audRows[0]
          auditoria = {
            totalRegistros: Number(a.total_registros) || 0,
            conFechaValida: Number(a.con_fecha_valida) || 0,
            conProveedor: Number(a.con_proveedor) || 0,
            conProveedorNorm: Number(a.con_proveedor_norm) || 0,
            conRubro: Number(a.con_rubro) || 0,
            conEmpresaOp: Number(a.con_empresa_op) || 0,
            conCentroCosto: Number(a.con_centro_costo) || 0,
            conFechaPago: Number(a.con_fecha_pago) || 0,
            conSoporte: Number(a.con_soporte) || 0,
            conXubio: Number(a.con_xubio) || 0,
            sinClasificar: Number(a.sin_clasificar) || 0,
            clasificados: Number(a.clasificados) || 0,
            duplicadosEstimados: Number(a.duplicados) || 0,
          }
        }
      } catch { /* vista opcional */ }

      // --- ALERTAS: generadas dinámicamente desde los datos ---
      const alertas = buildAlertas(ingresos, egresos, clientes, auditoria)

      return {
        ingresos, clientes, mora, egresos,
        cobranza, alertas, auditoria,
        loading: false, error: null, source: 'supabase',
      }
    } catch (err) {
      return {
        ...INITIAL,
        loading: false,
        error: err.message,
        source: 'error',
      }
    }
  }, [])

  // Carga inicial + recarga cuando cambia refresh
  const [trigger, setTrigger] = useState(0)

  useEffect(() => {
    let cancelled = false
    setData(prev => ({ ...prev, loading: true, error: null }))
    fetchAll().then(result => {
      if (!cancelled) setData(result)
    })
    return () => { cancelled = true }
  }, [fetchAll, trigger])

  const refresh = useCallback(() => setTrigger(t => t + 1), [])

  return { ...data, refresh }
}

// Alertas generadas desde datos reales, no hardcodeadas
function buildAlertas(ingresos, egresos, clientes, auditoria) {
  const alertas = []

  // Auditoría: empresa operativa
  if (auditoria && auditoria.conEmpresaOp === 0 && auditoria.totalRegistros > 0) {
    alertas.push({
      tipo: 'critico',
      titulo: `0% empresa operativa (${auditoria.totalRegistros} reg)`,
      detalle: 'Imposible separar gastos ISP del grupo sin este campo.',
    })
  }

  // Auditoría: pendientes de clasificar
  if (auditoria && auditoria.sinClasificar > 0) {
    alertas.push({
      tipo: 'critico',
      titulo: `${auditoria.sinClasificar} registros sin clasificar`,
      detalle: 'Requieren criterio de gestión para separar OPEX/CAPEX.',
    })
  }

  // Facturación anómala
  const completos = ingresos.filter(i => i.periodo <= '2026-04')
  if (completos.length >= 2) {
    const avg = completos.reduce((s, i) => s + i.facturado, 0) / completos.length
    completos.forEach(i => {
      if (i.facturado > avg * 1.5) {
        alertas.push({
          tipo: 'warning',
          titulo: `Facturación alta ${i.periodo}: $${(i.facturado / 1e6).toFixed(1)}M`,
          detalle: `Promedio mensual: $${(avg / 1e6).toFixed(1)}M. Verificar.`,
        })
      }
      if (i.facturado < avg * 0.5) {
        alertas.push({
          tipo: 'warning',
          titulo: `Facturación baja ${i.periodo}: $${(i.facturado / 1e6).toFixed(1)}M`,
          detalle: `Promedio mensual: $${(avg / 1e6).toFixed(1)}M. Verificar.`,
        })
      }
    })
  }

  // Concentración cobranza
  if (clientes && clientes.bloqueados > 0) {
    const tasaMora = (clientes.bloqueados / clientes.habilitados) * 100
    if (tasaMora > 5) {
      alertas.push({
        tipo: 'warning',
        titulo: `Mora alta: ${tasaMora.toFixed(1)}%`,
        detalle: `${clientes.bloqueados} bloqueados de ${clientes.habilitados} habilitados.`,
      })
    }
  }

  return alertas
}
