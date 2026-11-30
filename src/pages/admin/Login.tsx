import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../lib/auth'
import { supabaseAtivo } from '../../lib/supabase'
import { Container, PageHeader } from '../../components/ui'

export function Login() {
  const { session, isAdmin, carregando, entrar, sair } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  if (!supabaseAtivo) {
    return (
      <Container estreito>
        <PageHeader titulo="Área administrativa" />
        <p className="card p-6 text-sm text-white/85">
          O Supabase ainda não está configurado. Preencha <code className="text-cyan">VITE_SUPABASE_URL</code> e{' '}
          <code className="text-cyan">VITE_SUPABASE_ANON_KEY</code> no arquivo <code>.env.local</code> (veja o README).
        </p>
      </Container>
    )
  }

  if (!carregando && session && isAdmin) return <Navigate to="/admin" replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setErro(null)
    setEnviando(true)
    try {
      await entrar(email, senha)
    } catch {
      setErro('E-mail ou senha inválidos.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Container estreito>
      <PageHeader titulo="Área administrativa" subtitulo="Acesso restrito." />
      {session && !carregando && !isAdmin ? (
        <div className="card p-6 text-center text-sm">
          <p>Este usuário não tem permissão de administrador.</p>
          <button type="button" onClick={sair} className="btn-link mx-auto mt-4 w-40">Sair</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="card grid gap-4 p-6">
          <div>
            <label className="label" htmlFor="email">E-mail</label>
            <input id="email" type="email" autoComplete="username" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="senha">Senha</label>
            <input id="senha" type="password" autoComplete="current-password" required className="input" value={senha} onChange={(e) => setSenha(e.target.value)} />
          </div>
          {erro && <p className="text-sm text-red-300">{erro}</p>}
          <button type="submit" disabled={enviando} className="btn-link disabled:opacity-50">
            {enviando ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      )}
    </Container>
  )
}
