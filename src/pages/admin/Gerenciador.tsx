import { useState, type FormEvent, type ReactNode } from 'react'
import { FaPen, FaPlus, FaTrash } from 'react-icons/fa6'
import { excluir, salvar, useLista } from '../../lib/data'
import type { Tabela } from '../../lib/types'

interface Base {
  id: string
  ativo: boolean
  ordem: number
}

/**
 * CRUD genérico: lista + formulário. Cada aba do admin informa como renderizar
 * a linha da tabela e os campos do formulário.
 */
export function Gerenciador<T extends Base>({
  tabela,
  titulo,
  vazio,
  colunas,
  formulario,
}: {
  tabela: Tabela
  titulo: string
  vazio: Omit<T, 'id'>
  colunas: (item: T) => ReactNode
  formulario: (valor: Omit<T, 'id'>, set: <K extends keyof T>(k: K, v: T[K]) => void) => ReactNode
}) {
  const { dados, carregando, erro, recarregar } = useLista<T>(tabela, false)
  const [editando, setEditando] = useState<(Omit<T, 'id'> & { id?: string }) | null>(null)
  const [msg, setMsg] = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)
  const [salvando, setSalvando] = useState(false)

  const set = <K extends keyof T>(k: K, v: T[K]) => setEditando((e) => (e ? { ...e, [k]: v } : e))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!editando) return
    setSalvando(true)
    setMsg(null)
    try {
      await salvar(tabela, editando as Record<string, unknown> & { id?: string })
      setEditando(null)
      setMsg({ tipo: 'ok', texto: 'Salvo com sucesso.' })
      await recarregar()
    } catch (err) {
      setMsg({ tipo: 'erro', texto: err instanceof Error ? err.message : 'Erro ao salvar.' })
    } finally {
      setSalvando(false)
    }
  }

  async function onExcluir(item: T) {
    if (!confirm('Excluir este registro? Esta ação não pode ser desfeita.')) return
    try {
      await excluir(tabela, item.id)
      setMsg({ tipo: 'ok', texto: 'Registro excluído.' })
      await recarregar()
    } catch (err) {
      setMsg({ tipo: 'erro', texto: err instanceof Error ? err.message : 'Erro ao excluir.' })
    }
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{titulo}</h2>
        {!editando && (
          <button
            type="button"
            onClick={() => setEditando({ ...vazio, ordem: (dados.at(-1)?.ordem ?? 0) + 1 })}
            className="btn-link px-4 py-2 text-sm"
          >
            <FaPlus /> Novo
          </button>
        )}
      </div>

      {msg && <p className={`mb-4 rounded-lg px-3 py-2 text-sm ${msg.tipo === 'ok' ? 'bg-whats/15 text-whats' : 'bg-red-500/15 text-red-300'}`}>{msg.texto}</p>}

      {editando && (
        <form onSubmit={onSubmit} className="card mb-6 grid gap-4 p-5">
          <h3 className="font-medium text-cyan">{editando.id ? 'Editar' : 'Novo registro'}</h3>
          {formulario(editando, set)}
          <div className="flex gap-2">
            <button type="submit" disabled={salvando} className="btn-link px-6 py-2 text-sm disabled:opacity-50">
              {salvando ? 'Salvando…' : 'Salvar'}
            </button>
            <button type="button" onClick={() => setEditando(null)} className="rounded-full px-6 py-2 text-sm text-white/70 hover:text-white">
              Cancelar
            </button>
          </div>
        </form>
      )}

      {carregando && <p className="text-sm text-white/60">Carregando…</p>}
      {erro && <p className="text-sm text-red-300">{erro}</p>}
      {!carregando && dados.length === 0 && <p className="card p-5 text-sm text-white/70">Nenhum registro ainda.</p>}

      <ul className="grid gap-2">
        {dados.map((item) => (
          <li key={item.id} className={`card flex items-center gap-3 p-3 ${item.ativo ? '' : 'opacity-50'}`}>
            <span className="w-8 text-center text-xs text-white/50">{item.ordem}</span>
            <div className="min-w-0 flex-1">{colunas(item)}</div>
            {!item.ativo && <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">inativo</span>}
            <button type="button" onClick={() => setEditando(item)} aria-label="Editar" className="rounded-full p-2 text-cyan hover:bg-white/10">
              <FaPen />
            </button>
            <button type="button" onClick={() => onExcluir(item)} aria-label="Excluir" className="rounded-full p-2 text-red-300 hover:bg-white/10">
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
