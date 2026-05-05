// Hook simple — solo lee datos reales del archivo demo.js
// Sin Supabase, sin vistas, sin errores
import { useState, useEffect, useCallback } from 'react'
import {
  ingresosDemo,
  clientesDemo,
  moraDemo,
  egresosDemo,
  cobranzaDemo,
  alertasDemo,
  auditoriaDemo,
} from '../data/demo'

const INITIAL = {
  ingresos: ingresosDemo,
  clientes: clientesDemo,
  mora: moraDemo,
  egresos: egresosDemo,
  cobranza: cobranzaDemo,
  alertas: alertasDemo,
  auditoria: auditoriaDemo,
  loading: false,
  error: null,
  source: 'demo',
}

export function useWeConnectData() {
  const [data, setData] = useState(INITIAL)

  const refresh = useCallback(() => {
    // Solo resetear al estado inicial
    setData(INITIAL)
  }, [])

  return { ...data, refresh }
}