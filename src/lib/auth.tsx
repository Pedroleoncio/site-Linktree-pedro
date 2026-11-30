import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'

interface AuthState {
  session: Session | null
  isAdmin: boolean
  carregando: boolean
  entrar: (email: string, senha: string) => Promise<void>
  sair: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setCarregando(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  // Admin = usuário presente na tabela public.admins (validado também no banco via RLS).
  useEffect(() => {
    if (!supabase) return
    if (!session) {
      setIsAdmin(false)
      setCarregando(false)
      return
    }
    setCarregando(true)
    supabase
      .rpc('is_admin')
      .then(({ data, error }) => setIsAdmin(!error && data === true))
      .then(() => setCarregando(false))
  }, [session])

  async function entrar(email: string, senha: string) {
    if (!supabase) throw new Error('Supabase não configurado.')
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    if (error) throw error
  }

  async function sair() {
    await supabase?.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ session, isAdmin, carregando, entrar, sair }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth fora do AuthProvider')
  return ctx
}
