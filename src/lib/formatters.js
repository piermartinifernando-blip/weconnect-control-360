// Formateadores — moneda ARS, números, fechas, variaciones

// Moneda: $1.234.567
export const fmtCurrency = (n, dec = 0) => {
  if (n == null || isNaN(n)) return '$0'
  return '$' + Number(n).toLocaleString('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
}

// Moneda abreviada: $98.1M
export const fmtShort = (n) => {
  if (n == null || isNaN(n)) return '$0'
  const abs = Math.abs(n)
  const sign = n < 0 ? '-' : ''
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(1)}B`
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(1)}M`
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(0)}K`
  return `${sign}$${abs.toFixed(0)}`
}

// Número con separador de miles
export const fmtNum = (n, dec = 0) => {
  if (n == null || isNaN(n)) return '0'
  return Number(n).toLocaleString('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
}

// Porcentaje: 12.5%
export const fmtPct = (n, dec = 1) => {
  if (n == null || isNaN(n)) return '0%'
  return `${Number(n).toFixed(dec)}%`
}

// Período "2026-01" → "Ene 26"
export const fmtPeriod = (p) => {
  if (!p) return ''
  const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
  const [y, m] = p.split('-')
  return `${meses[parseInt(m, 10) - 1]} ${y.slice(2)}`
}

// Variación porcentual
export const calcVar = (current, previous) => {
  if (!previous || previous === 0) return null
  return ((current - previous) / Math.abs(previous)) * 100
}

// Color según variación
export const varColor = (val) => {
  if (val == null) return 'text-wc-text2'
  return val >= 0 ? 'text-wc-green' : 'text-wc-red'
}

// Flecha según variación
export const varArrow = (val) => {
  if (val == null) return ''
  return val >= 0 ? '▲' : '▼'
}
