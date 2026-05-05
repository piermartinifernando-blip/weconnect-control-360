// App principal — WeConnect Control 360
import { useState } from 'react'
import { useWeConnectData } from './hooks/useWeConnectData'
import DashboardTab from './pages/DashboardTab'
import IngresosTab from './pages/IngresosTab'
import ClientesTab from './pages/ClientesTab'
import EgresosTab from './pages/EgresosTab'
import AuditoriaTab from './pages/AuditoriaTab'
import {
  LayoutDashboard, TrendingUp, Users, Receipt, Shield,
  RefreshCw, Database, AlertCircle, Loader2
} from 'lucide-react'

const TABS = [
  { id: 'dashboard', label: 'Ejecutivo', icon: LayoutDashboard },
  { id: 'ingresos', label: 'Ingresos', icon: TrendingUp },
  { id: 'clientes', label: 'Clientes', icon: Users },
  { id: 'egresos', label: 'Egresos', icon: Receipt },
  { id: 'auditoria', label: 'Auditoría', icon: Shield },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const data = useWeConnectData()

  return (
    <div className="min-h-screen bg-wc-bg">
      {/* Header */}
      <header className="border-b border-wc-border bg-wc-surface/50">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">WeConnect</span>
                <span className="text-wc-text ml-1">Control 360</span>
              </h1>
              <p className="text-[10px] text-wc-text2 -mt-0.5 tracking-wide">BUSINESS INTELLIGENCE · ISP · DATOS REALES</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <SourceBadge source={data.source} />
            <button onClick={data.refresh} disabled={data.loading} className="p-2 rounded-lg hover:bg-wc-surface2 transition-colors disabled:opacity-50" title="Refrescar">
              <RefreshCw className={`w-4 h-4 text-wc-text2 ${data.loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Nav tabs */}
      <nav className="sticky top-0 z-30 bg-wc-bg/80 backdrop-blur-xl border-b border-wc-border">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {TABS.map(tab => {
              const Icon = tab.icon
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-wc-accent/15 text-wc-accent border border-wc-accent/30'
                      : 'text-wc-text2 hover:text-wc-text hover:bg-wc-surface2'
                  }`}>
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Contenido */}
      <main className="max-w-[1400px] mx-auto px-4 py-6">
        {data.loading && (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-8 h-8 text-wc-accent animate-spin mb-4" />
            <p className="text-sm text-wc-text2">Cargando datos de WeConnect...</p>
          </div>
        )}

        {data.error && !data.loading && (
          <div className="mb-4 flex items-center gap-2 text-sm text-wc-amber bg-amber-500/10 border border-amber-500/20 rounded-lg px-4 py-2">
            <AlertCircle className="w-4 h-4" />
            <span>Error: {data.error}. Mostrando datos embebidos.</span>
          </div>
        )}

        {!data.loading && (
          <>
            {activeTab === 'dashboard' && <DashboardTab ingresos={data.ingresos} egresos={data.egresos} clientes={data.clientes} alertas={data.alertas} />}
            {activeTab === 'ingresos' && <IngresosTab ingresos={data.ingresos} cobranza={data.cobranza} />}
            {activeTab === 'clientes' && <ClientesTab clientes={data.clientes} mora={data.mora} />}
            {activeTab === 'egresos' && <EgresosTab egresos={data.egresos} />}
            {activeTab === 'auditoria' && <AuditoriaTab auditoria={data.auditoria} egresos={data.egresos} />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-wc-border py-6 mt-12">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <p className="text-xs text-wc-text2">WeConnect Control 360 v2 · Grupo Netsharing · 15 empresas · Datos al 05/05/2026</p>
          <p className="text-[10px] text-wc-text2/60 mt-1">Fuentes: ISPCube (customers, cash, bills) + Matriz Egresos v2</p>
        </div>
      </footer>
    </div>
  )
}

function SourceBadge({ source }) {
  if (source === 'supabase') {
    return (
      <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
        <Database className="w-3 h-3 text-green-400" />
        <span className="text-[10px] font-medium text-green-400 uppercase tracking-wider">Supabase Live</span>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1">
      <Database className="w-3 h-3 text-violet-400" />
      <span className="text-[10px] font-medium text-violet-400 uppercase tracking-wider">Datos Reales</span>
    </div>
  )
}
