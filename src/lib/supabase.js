// Cliente Supabase — lee credenciales de variables de entorno
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    '[WeConnect] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY no configuradas. Usando datos demo.'
  )
}

// Crear cliente solo si hay credenciales
export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null

// Helper: indica si Supabase está disponible
export const isSupabaseReady = () => supabase !== null
