import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// A anon key é pública por design: a proteção dos dados é feita pelas políticas RLS (supabase/schema.sql).
export const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null

export const supabaseAtivo = supabase !== null
