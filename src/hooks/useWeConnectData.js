// Hook principal — intenta Supabase, cae a datos REALES embebidos
import { useState, useEffect, useCallback } from 'react'
import { supabase, isSupabaseReady } from '../lib/supabase'
import {
  ingresosDemo, clientesDemo, moraDemo,
  egresosDemo, cobranzaDemo, alertasDemo, auditoriaDemo,
} from '../data/demo'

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

export function useWeConnectData() {
  const [data, setData] = useState(INITIAL)

  // Intentar cargar desde Supabase
  const fetchFromSupabase = useCallback(async () => {
    try {
      const [ingRes, cliRes, egrRes] = await Promise.all([
        supabase.from('vw_resultado_mensual').select('*').order('periodo'),
        supabase.from('vw_clientes_resumen').select('*'),
        supabase.from('vw_egresos_mensual_normalizado').select('*').order('periodo'),
      ])

      const errors = [ingRes, cliRes, egrRes]
        .filter(r => r.error)
        .map(r => r.error.message)

      if (errors.length > 0) throw new Error(errors.join(', '))

      return {
        ingresos: ingRes.data || [],
        clientes: cliRes.data?.[0] || null,
        egresos: egrRes.data || [],
        source: 'supabase',
      }
    } catch (err) {
      console.warn('[WeConnect] Supabase falló:', err.message)
      return null
    }
  }, [])

  // Datos reales embebidos como fallback
  const loadDemo = useCallback(() => ({
    ingresos: ingresosDemo,
    clientes: clientesDemo,
    mora: moraDemo,
    egresos: egresosDemo,
    cobranza: cobranzaDemo,
    alertas: alertasDemo,
    auditoria: auditoriaDemo,
    source: 'demo',
  }), [])

  // Carga inicial
  useEffect(() => {
    const load = async () => {
      setData(prev => ({ ...prev, loading: true, error: null }))
      try {
        let result = null
        if (isSupabaseReady()) {
          result = await fetchFromSupabase()
        }
        if (!result) result = loadDemo()
        setData(prev => ({ ...prev, ...result, loading: false }))
      } catch (err) {
        setData(prev => ({
          ...prev, ...loadDemo(),
          loading: false, error: err.message,
        }))
      }
    }
    load()
  }, [fetchFromSupabase, loadDemo])

  // Refrescar datos
  const refresh = useCallback(() => {
    setData(INITIAL)
  }, [])

  return { ...data, refresh }
}
