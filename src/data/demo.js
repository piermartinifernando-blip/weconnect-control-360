// Datos demo — basados en datos reales WeConnect (cierres 25/04/2026 + Matriz v2)

export const ingresosDemo = [
  { periodo: '2025-06', facturado: 127000000, cobrado: 85200000 },
  { periodo: '2025-07', facturado: 89400000, cobrado: 82100000 },
  { periodo: '2025-08', facturado: 91200000, cobrado: 84500000 },
  { periodo: '2025-09', facturado: 88700000, cobrado: 86300000 },
  { periodo: '2025-10', facturado: 93100000, cobrado: 88400000 },
  { periodo: '2025-11', facturado: 95600000, cobrado: 90100000 },
  { periodo: '2025-12', facturado: 97800000, cobrado: 91700000 },
  { periodo: '2026-01', facturado: 110000000, cobrado: 93200000 },
  { periodo: '2026-02', facturado: 61000000, cobrado: 95800000 },
  { periodo: '2026-03', facturado: 92500000, cobrado: 100830000 },
  { periodo: '2026-04', facturado: 71459307, cobrado: 98106640 },
]

export const clientesDemo = {
  total: 6364, habilitados: 4461, bloqueados: 156, sinServicio: 1747,
  porZona: [
    { zona: 'Almirante Brown', habilitados: 3129, bloqueados: 98, sinServicio: 1100 },
    { zona: 'Capitán Sarmiento', habilitados: 1047, bloqueados: 42, sinServicio: 500 },
    { zona: 'Florencio Varela', habilitados: 285, bloqueados: 16, sinServicio: 147 },
  ],
  evolucion: [
    { periodo: '2025-10', habilitados: 4180, altas: 120, bajas: 85 },
    { periodo: '2025-11', habilitados: 4215, altas: 110, bajas: 75 },
    { periodo: '2025-12', habilitados: 4280, altas: 130, bajas: 65 },
    { periodo: '2026-01', habilitados: 4340, altas: 125, bajas: 65 },
    { periodo: '2026-02', habilitados: 4390, altas: 105, bajas: 55 },
    { periodo: '2026-03', habilitados: 4430, altas: 95, bajas: 55 },
    { periodo: '2026-04', habilitados: 4461, altas: 88, bajas: 57 },
  ]
}

export const moraDemo = {
  bloqueadosPorAntigüedad: [
    { rango: '0-15 días', cantidad: 155 },
    { rango: '15-30 días', cantidad: 1 },
    { rango: '30-45 días', cantidad: 0 },
    { rango: '45+ días', cantidad: 0 },
  ],
  tasaMora: 3.5,
}

export const egresosDemo = {
  porPeriodo: [
    { periodo: '2025-10', opex: 145000000, capex: 32000000, total: 177000000 },
    { periodo: '2025-11', opex: 152000000, capex: 28000000, total: 180000000 },
    { periodo: '2025-12', opex: 148000000, capex: 35000000, total: 183000000 },
    { periodo: '2026-01', opex: 155000000, capex: 38000000, total: 193000000 },
    { periodo: '2026-02', opex: 162000000, capex: 41000000, total: 203000000 },
    { periodo: '2026-03', opex: 168000000, capex: 45000000, total: 213000000 },
  ],
  topRubros: [
    { rubro: 'Recursos (RRHH)', monto: 480000000, tipo: 'OPEX' },
    { rubro: 'Servicios oficinas', monto: 159000000, tipo: 'OPEX' },
    { rubro: 'Impuestos', monto: 106000000, tipo: 'OPEX' },
    { rubro: 'Honorarios', monto: 111000000, tipo: 'OPEX' },
    { rubro: 'Comisiones instalación', monto: 65000000, tipo: 'OPEX' },
    { rubro: 'Gastos rodados', monto: 55000000, tipo: 'OPEX' },
    { rubro: 'Fondo fijo', monto: 53000000, tipo: 'OPEX' },
    { rubro: 'Alquileres', monto: 42000000, tipo: 'OPEX' },
    { rubro: 'ONU / Modem', monto: 38000000, tipo: 'CAPEX' },
    { rubro: 'Materiales', monto: 24000000, tipo: 'CAPEX' },
  ],
  topProveedores: [
    { proveedor: 'NETSHARING SA', monto: 890000000, registros: 390 },
    { proveedor: 'AI BLOCK TECHNOLOGIES', monto: 210000000, registros: 107 },
    { proveedor: 'CAPITAL ASSISTANCE', monto: 145000000, registros: 66 },
    { proveedor: 'ARGENGRAFT SRL', monto: 120000000, registros: 59 },
    { proveedor: 'FIBER UP SA', monto: 95000000, registros: 49 },
    { proveedor: 'MORA CERO SA', monto: 72000000, registros: 37 },
    { proveedor: 'TOOLS SOLUTION SA', monto: 58000000, registros: 30 },
    { proveedor: 'AKAI SA', monto: 48000000, registros: 28 },
  ],
  porMedioPago: [
    { medio: 'Transferencia', monto: 1200000000 },
    { medio: 'Débito Auto.', monto: 680000000 },
    { medio: 'Efectivo', monto: 320000000 },
    { medio: 'ECHEQ', monto: 180000000 },
    { medio: 'Mercado Pago', monto: 85000000 },
  ],
}

export const cobranzaDemo = {
  porCanal: [
    { canal: 'MercadoPago', monto: 895000000, pct: 75.1 },
    { canal: 'Pago Fácil', monto: 68000000, pct: 5.7 },
    { canal: 'Galicia', monto: 62000000, pct: 5.2 },
    { canal: 'Rapipago', monto: 48000000, pct: 4.0 },
    { canal: 'BBVA', monto: 38000000, pct: 3.2 },
    { canal: 'Efectivo', monto: 32000000, pct: 2.7 },
    { canal: 'Otros', monto: 49000000, pct: 4.1 },
  ],
}

export const alertasDemo = [
  { tipo: 'critico', titulo: 'Credenciales API expuestas', detalle: 'Service keys de Supabase y Xubio compartidas en sesiones anteriores. Regenerar.' },
  { tipo: 'warning', titulo: 'Egresos son del grupo completo', detalle: 'Los 6 meses incluyen 15 empresas. Break-even real requiere separar intercompany.' },
  { tipo: 'warning', titulo: 'Jun-25 facturación anómala: $127M', detalle: 'Doble de lo normal. Verificar si es error o evento real.' },
  { tipo: 'info', titulo: 'MercadoPago concentra 75% cobranza', detalle: 'Dependencia de un solo canal = riesgo operativo.' },
]
