// ═══════════════════════════════════════════════════════════
// Datos REALES — Extraídos de ISPCube CSVs + Matriz v2
// Fecha extracción: 05/05/2026
// Fuentes: customers (6.469), cash (44.115), bills (61.688), Matriz (1.312)
// ═══════════════════════════════════════════════════════════

// --- INGRESOS: facturación neta (FA+FB-CA-CB excl anuladas) + cobranza real ---
export const ingresosDemo = [
  { periodo: '2025-06', facturado: 127218947, cobrado:  62497765 },
  { periodo: '2025-07', facturado:  74066756, cobrado:  64895406 },
  { periodo: '2025-08', facturado:  66204530, cobrado:  70196297 },
  { periodo: '2025-09', facturado:  96246298, cobrado:  76620885 },
  { periodo: '2025-10', facturado:  88780005, cobrado:  78080014 },
  { periodo: '2025-11', facturado: 100868901, cobrado:  85401656 },
  { periodo: '2025-12', facturado:  85762451, cobrado:  92867046 },
  { periodo: '2026-01', facturado: 104058789, cobrado:  95962242 },
  { periodo: '2026-02', facturado:  60954032, cobrado:  95169194 },
  { periodo: '2026-03', facturado: 125524872, cobrado: 108285938 },
  { periodo: '2026-04', facturado: 131815851, cobrado: 106283133 },
  { periodo: '2026-05', facturado:  17698260, cobrado:   6951385 },
]

// --- CLIENTES: snapshot actual ---
export const clientesDemo = {
  total: 6469,
  habilitados: 4473,
  bloqueados: 205,
  sinServicio: 1791,
  deudaTotal: 174853842,
  deudaHabilitados: 105878442,
  deudaBloqueados: 6619438,
  deudaSinServicio: 62355961,
  avgDeudaHab: 23671,
  avgDeudaBloq: 32290,
  porZona: [
    { zona: 'Almirante Brown', total: 3130 },
    { zona: 'Capitán Sarmiento', total: 1871 },
    { zona: 'Ministro Rivadavia', total: 547 },
    { zona: 'Glew', total: 506 },
    { zona: 'Longchamps', total: 219 },
    { zona: 'Florencio Varela', total: 113 },
    { zona: 'Burzaco', total: 83 },
  ],
  evolucion: [
    { periodo: '2025-06', altas: 236 },
    { periodo: '2025-07', altas: 278 },
    { periodo: '2025-08', altas: 299 },
    { periodo: '2025-09', altas: 281 },
    { periodo: '2025-10', altas: 325 },
    { periodo: '2025-11', altas: 225 },
    { periodo: '2025-12', altas: 279 },
    { periodo: '2026-01', altas: 354 },
    { periodo: '2026-02', altas: 292 },
    { periodo: '2026-03', altas: 359 },
    { periodo: '2026-04', altas: 357 },
    { periodo: '2026-05', altas: 49 },
  ],
}

// --- MORA ---
export const moraDemo = {
  totalBloqueados: 205,
  tasaMora: 4.6,
  bloqueadosPorAntiguedad: [
    { rango: '0-15 días', cantidad: 200 },
    { rango: '15-30 días', cantidad: 3 },
    { rango: '30-45 días', cantidad: 1 },
    { rango: '45+ días', cantidad: 1 },
  ],
}

// --- EGRESOS: Matriz v2 — $2.55B, 1.312 registros ---
export const egresosDemo = {
  totalGeneral: 2549948915,
  totalRegistros: 1312,
  porPeriodo: [
    { periodo: '2026-01', opex: 86587180, capex: 18782620, pendiente: 303618433, total: 483142812 },
    { periodo: '2026-02', opex: 93627852, capex: 15611815, pendiente: 141936320, total: 589264141 },
    { periodo: '2026-03', opex: 88057944, capex: 14971101, pendiente: 256178854, total: 663073677 },
    { periodo: '2026-04', opex: 0,        capex: 0,        pendiente: 60775288,  total: 813706285 },
  ],
  topRubros: [
    { rubro: 'Fact. Enacom Rendición', monto: 869544338, registros: 34, tipo: 'OPEX' },
    { rubro: 'Canon',                  monto: 608105596, registros: 13, tipo: 'OPEX' },
    { rubro: 'Recursos (RRHH)',        monto: 274325125, registros: 353, tipo: 'OPEX' },
    { rubro: 'Factura Terceros',       monto: 193300383, registros: 16, tipo: 'OPEX' },
    { rubro: 'Construcción ETAPA I',   monto: 92734780,  registros: 12, tipo: 'CAPEX' },
    { rubro: 'ONU',                    monto: 63346913,  registros: 21, tipo: 'CAPEX' },
    { rubro: 'Alquileres',            monto: 58892078,  registros: 42, tipo: 'OPEX' },
    { rubro: 'Impuestos',             monto: 43890849,  registros: 106, tipo: 'OPEX' },
    { rubro: 'Comisiones instalación', monto: 28150700,  registros: 65, tipo: 'OPEX' },
    { rubro: 'Comisión MercadoPago',   monto: 25579776,  registros: 4,  tipo: 'OPEX' },
    { rubro: 'Servicios oficinas',     monto: 24742218,  registros: 159, tipo: 'OPEX' },
    { rubro: 'Honorarios',            monto: 23380740,  registros: 30, tipo: 'OPEX' },
  ],
  topProveedores: [
    { proveedor: 'NETSHARING SA',         monto: 537388942, registros: 390 },
    { proveedor: 'AKAI SA',               monto: 228904945, registros: 28 },
    { proveedor: 'CAPITAL ASSISTANCE SA', monto: 83915957,  registros: 66 },
    { proveedor: 'ARGENGRAFT SRL',        monto: 74466696,  registros: 59 },
    { proveedor: 'AI BLOCK TECHNOLOGIES', monto: 58737493,  registros: 105 },
    { proveedor: 'MORA CERO SA',          monto: 56579292,  registros: 37 },
    { proveedor: 'FIBER UP SA',           monto: 24287737,  registros: 49 },
    { proveedor: 'LA EXPRESION SRL',      monto: 11732099,  registros: 21 },
    { proveedor: 'LSJ SRL',               monto: 8967012,   registros: 23 },
    { proveedor: 'TOOLS SOLUTION SA',     monto: 7939023,   registros: 30 },
  ],
  porMedioPago: [
    { medio: 'Transferencia',     monto: 1271998111 },
    { medio: 'Efectivo',          monto: 1035381015 },
    { medio: 'ECHEQ',             monto: 197780929 },
    { medio: 'Débito Automático', monto: 37412163 },
    { medio: 'Mercado Pago',      monto: 7376697 },
  ],
  porCriterioGestion: [
    { criterio: 'Pendiente',          monto: 762508896, registros: 498 },
    { criterio: 'OPEX recurrente',    monto: 261886976, registros: 311 },
    { criterio: 'CAPEX',              monto: 49365536,  registros: 27 },
    { criterio: 'OPEX extraordinario', monto: 6386000,  registros: 4 },
  ],
  porFiltroRapido: [
    { filtro: 'Pendiente | Clasificar',      monto: 750565738, registros: 460 },
    { filtro: 'RRHH | Sueldos',              monto: 147393423, registros: 248 },
    { filtro: 'RRHH | Cargas sociales',      monto: 47674547,  registros: 24 },
    { filtro: 'CAPEX | Módem / ONU',         monto: 38440995,  registros: 12 },
    { filtro: 'Alquileres | Recurrente',     monto: 37586531,  registros: 28 },
    { filtro: 'Mayorista | Conectividad',    monto: 29232475,  registros: 11 },
    { filtro: 'CAPEX | Herram. / Mat.',      monto: 10924541,  registros: 15 },
    { filtro: 'Alquileres | Extraordinario', monto: 6386000,   registros: 4 },
    { filtro: 'Fondo fijo | Bernardis',      monto: 6121797,   registros: 14 },
    { filtro: 'Fondo fijo | Araujo',         monto: 4277900,   registros: 14 },
    { filtro: 'Fondo fijo | Acevedo',        monto: 837900,    registros: 6 },
    { filtro: 'Fondo fijo | A rendir',       monto: 705561,    registros: 4 },
  ],
}

// --- COBRANZA: canales con monto real ---
export const cobranzaDemo = {
  totalCobranza: 2415507624,
  totalOperaciones: 44115,
  porCanal: [
    { canal: 'MercadoPago',       monto: 905671021, ops: 32564, pct: 37.5 },
    { canal: 'Pago Fácil',        monto: 68498432,  ops: 2661,  pct: 2.8 },
    { canal: 'Visa Prisma',       monto: 67721641,  ops: 2658,  pct: 2.8 },
    { canal: 'Caja CS',           monto: 58706813,  ops: 2062,  pct: 2.4 },
    { canal: 'Banco Galicia',     monto: 43682701,  ops: 1597,  pct: 1.8 },
    { canal: 'SIRO',              monto: 32667181,  ops: 1245,  pct: 1.4 },
    { canal: 'Mastercard Prisma', monto: 14574191,  ops: 581,   pct: 0.6 },
    { canal: 'Débito Aut. Prov.', monto: 5473852,   ops: 244,   pct: 0.2 },
    { canal: 'Transferencia',     monto: 4847834,   ops: 226,   pct: 0.2 },
    { canal: 'MercadoPago (2)',   monto: 3623236,   ops: 174,   pct: 0.1 },
  ],
  porZona: [
    { zona: 'Almirante Brown',    ops: 24407 },
    { zona: 'Capitán Sarmiento',  ops: 16966 },
    { zona: 'Ministro Rivadavia', ops: 1071 },
    { zona: 'Glew',               ops: 897 },
    { zona: 'Longchamps',         ops: 329 },
    { zona: 'Florencio Varela',   ops: 318 },
    { zona: 'Burzaco',            ops: 125 },
  ],
}

// --- ALERTAS: hallazgos reales ---
export const alertasDemo = [
  { tipo: 'critico', titulo: '100% registros sin empresa operativa', detalle: '1.312/1.312 sin empresa_operativa. Imposible separar ISP del grupo.' },
  { tipo: 'critico', titulo: '460 pendientes = $750.6M sin clasificar', detalle: '35% de registros, 29% del monto total. Empezar por mayor importe.' },
  { tipo: 'warning', titulo: 'Abril 2026 sin OPEX/CAPEX clasificado', detalle: '334 registros de abril con criterio_gestion vacío.' },
  { tipo: 'warning', titulo: 'Jun-25 facturación anómala: $127.2M', detalle: 'Doble del mes siguiente ($74M). Verificar si es error o evento real.' },
  { tipo: 'warning', titulo: 'Feb-26 facturación baja: $61.0M', detalle: 'Caída del 41% vs enero ($104M). ¿Estacional o error de cierre?' },
  { tipo: 'info', titulo: 'MercadoPago: 73.8% operaciones, 37.5% monto', detalle: 'Dependencia operativa alta en un solo canal.' },
  { tipo: 'info', titulo: 'Cobranza crece +70% en 11 meses', detalle: 'De $62.5M (Jun-25) a $106.3M (Abr-26). Tendencia sólida.' },
]

// --- AUDITORÍA: calidad de datos ---
export const auditoriaDemo = {
  totalRegistros: 1312,
  conFechaValida: 1312,
  conProveedor: 1308,
  conProveedorNorm: 888,
  conRubro: 1307,
  conEmpresaOp: 0,
  conCentroCosto: 32,
  conFechaPago: 0,
  conSoporte: 0,
  conXubio: 0,
  sinClasificar: 460,
  clasificados: 852,
  duplicadosEstimados: 45,
}
